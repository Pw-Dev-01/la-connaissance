"""Mise à jour des taux : banques centrales et rendements obligataires 10 ans.

Écrit deux fichiers JSON dans api/ :
  - central-bank-rates.json  (taux directeurs + historique 20 ans)
  - bond-rates.json          (rendements 10 ans + historique 20 ans)

Variables d'environnement facultatives :
  ONLY_CODES=FED,UST10Y  limite la mise à jour à ces codes (mode test)
  STRICT=1               la moindre erreur annule tout
"""

from __future__ import annotations

import csv
import io
import json
import math
import os
import re
import sys
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Callable
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup
from pypdf import PdfReader
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry


# ============================================================
# CONFIGURATION
# ============================================================

# Chemin indépendant du dossier d'où le script est lancé :
# scripts/rates.py -> racine du repo -> api/
API_DIR = Path(__file__).resolve().parent.parent / "api"
OUTPUT_PATH = API_DIR / "central-bank-rates.json"
BONDS_OUTPUT_PATH = API_DIR / "bond-rates.json"

TIMEOUT = (10, 45)

# Un taux déjà décidé compte même si son entrée en vigueur est proche :
# on accepte des observations datées jusqu'à N jours dans le futur.
MAX_FUTURE_DAYS = 14

# Obligations : historique demandé pour le calcul courant et la courbe 20 ans,
# et ancienneté maximale de la dernière valeur (week-ends et jours fériés compris).
HISTORY_YEARS = 20
BOND_LOOKBACK_DAYS = HISTORY_YEARS * 365 + 30
BOND_MAX_AGE_DAYS = 10

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0 Safari/537.36"
    ),
    "Accept": "*/*",
    "Accept-Language": "en-GB,en;q=0.9",
}

REQUIRED_CODES = ("FED", "BCE", "BOE", "BOJ", "BOC")
REQUIRED_BOND_CODES = (
    "OAT10Y",
    "BUND10Y",
    "UST10Y",
    "GILT10Y",
    "JGB10Y",
    "CNGB10Y",
)

DEFAULTS = {
    "FED": {"bankName": "Réserve fédérale", "zone": "États-Unis"},
    "BCE": {"bankName": "Banque centrale européenne", "zone": "Zone euro"},
    "BOE": {"bankName": "Banque d'Angleterre", "zone": "Royaume-Uni"},
    "BOJ": {"bankName": "Banque du Japon", "zone": "Japon"},
    "BOC": {"bankName": "Banque du Canada", "zone": "Canada"},
}

BOND_DEFAULTS = {
    "OAT10Y": {"name": "OAT 10 ans", "zone": "France"},
    "BUND10Y": {"name": "Bund 10 ans", "zone": "Allemagne"},
    "UST10Y": {"name": "US Treasury 10 ans", "zone": "États-Unis"},
    "GILT10Y": {"name": "Gilt 10 ans", "zone": "Royaume-Uni"},
    "JGB10Y": {"name": "JGB 10 ans", "zone": "Japon"},
    "CNGB10Y": {"name": "Obligation d'État 10 ans", "zone": "Chine"},
}

SOURCE_URLS = {
    "FED": "https://www.newyorkfed.org/markets/reference-rates/effr",
    "BCE": (
        "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/"
        "key_ecb_interest_rates/html/index.en.html"
    ),
    "BOE": (
        "https://www.bankofengland.co.uk/boeapps/database/"
        "fromshowcolumns.asp?SeriesCodes=IUDBEDR"
    ),
    "BOC": (
        "https://www.bankofcanada.ca/core-functions/"
        "monetary-policy/key-interest-rate/"
    ),
}

HISTORY_URLS = {
    "FED": "https://fred.stlouisfed.org/series/DFEDTARU",
    "BCE": "https://data.ecb.europa.eu/data/datasets/FM/FM.B.U2.EUR.4F.KR.DFR.LEV",
    "BOE": "https://www.bankofengland.co.uk/boeapps/database/Bank-Rate.asp",
    "BOJ": "https://www.boj.or.jp/en/mopo/mpmdeci/index.htm",
    "BOC": "https://www.bankofcanada.ca/rates/interest-rates/canadian-interest-rates/",
}

# Liens des séries réellement utilisées pour history20y (distinctes des sources
# du taux courant). Les séries FRED ci-dessous reprennent les données mensuelles
# de l'OCDE pour FR/DE/GB/JP et la série quotidienne DGS10 pour les États-Unis.
BOND_HISTORY_URLS = {
    "OAT10Y": "https://fred.stlouisfed.org/series/IRLTLT01FRM156N",
    "BUND10Y": "https://fred.stlouisfed.org/series/IRLTLT01DEM156N",
    "UST10Y": "https://fred.stlouisfed.org/series/DGS10",
    "GILT10Y": "https://fred.stlouisfed.org/series/IRLTLT01GBM156N",
    "JGB10Y": "https://fred.stlouisfed.org/series/IRLTLT01JPM156N",
    "CNGB10Y": "https://www.macrosights.com/data/china-10-year-bond-yield",
}


# ============================================================
# STRUCTURES ET OUTILS
# ============================================================

@dataclass
class Observation:
    observation_date: date
    value: float
    label: str


@dataclass
class RateHistory:
    code: str
    observations: list[Observation]
    source: str
    # Série historique indépendante du flux utilisé pour le taux le plus récent.
    # Les banques centrales continuent d'utiliser observations directement.
    history_observations: list[Observation] | None = None


class RateUpdateError(Exception):
    """Erreur empêchant une mise à jour fiable des taux."""


SESSION = requests.Session()
SESSION.headers.update(HEADERS)

RETRY = Retry(
    total=2,
    connect=2,
    read=2,
    backoff_factor=3,
    status_forcelist=(429, 500, 502, 503, 504),
    allowed_methods=("GET",),
)

SESSION.mount("https://", HTTPAdapter(max_retries=RETRY))
SESSION.mount("http://", HTTPAdapter(max_retries=RETRY))


def get_text(url: str) -> str:
    response = SESSION.get(url, timeout=TIMEOUT)
    response.raise_for_status()
    return response.text


def get_bytes(url: str) -> bytes:
    response = SESSION.get(url, timeout=TIMEOUT)
    response.raise_for_status()
    return response.content


def parse_number(value: str) -> float:
    cleaned = (
        str(value)
        .strip()
        .replace("%", "")
        .replace(",", ".")
        .replace("\u00a0", "")
    )
    result = float(cleaned)
    if not math.isfinite(result):
        raise RateUpdateError(f"Valeur non valide : {value}")
    return result


def parse_date(value: str, formats: tuple[str, ...]) -> date:
    for fmt in formats:
        try:
            return datetime.strptime(value.strip(), fmt).date()
        except ValueError:
            continue
    raise RateUpdateError(f"Date non reconnue : {value}")


def validate_observations(
    code: str,
    observations: list[Observation],
    max_age_days: int = 400,
    max_future_days: int = MAX_FUTURE_DAYS,
) -> list[Observation]:
    if not observations:
        raise RateUpdateError(f"{code} : aucune observation récupérée.")

    observations.sort(key=lambda item: item.observation_date)
    unique: dict[date, Observation] = {}

    for item in observations:
        if item.observation_date > date.today() + timedelta(days=max_future_days):
            print(
                f"{code} : date future ignorée "
                f"({item.observation_date}, {item.label}).",
                file=sys.stderr,
            )
            continue
        if not math.isfinite(item.value):
            raise RateUpdateError(f"{code} : taux non numérique.")
        unique[item.observation_date] = item

    result = list(unique.values())
    if not result:
        raise RateUpdateError(f"{code} : aucune observation valide.")
    if len(result) < 2:
        raise RateUpdateError(f"{code} : historique insuffisant.")
    if (date.today() - result[-1].observation_date).days > max_age_days:
        raise RateUpdateError(
            f"{code} : dernière observation trop ancienne "
            f"({result[-1].observation_date})."
        )
    return result


def last_change(observations: list[Observation]) -> tuple[float, date]:
    if len(observations) < 2:
        raise RateUpdateError("Historique insuffisant.")
    for index in range(len(observations) - 1, 0, -1):
        previous = observations[index - 1]
        current_item = observations[index]
        if not math.isclose(current_item.value, previous.value, abs_tol=1e-7):
            return (
                round(current_item.value - previous.value, 4),
                current_item.observation_date,
            )
    return (0.0, observations[-1].observation_date)


def format_rate(value: float) -> str:
    return f"{value:.2f}%"


def format_date_fr(value: date) -> str:
    return value.strftime("%d/%m/%Y")


def build_history_20y(observations: list[Observation], years: int = HISTORY_YEARS) -> list[dict]:
    """Sous-échantillonne les observations en 1 point par mois sur N ans."""
    cutoff = date.today() - timedelta(days=years * 365)
    by_month: dict[str, float] = {}
    for item in sorted(observations, key=lambda x: x.observation_date):
        if item.observation_date >= cutoff:
            key = item.observation_date.strftime("%Y-%m")
            by_month[key] = round(item.value, 4)
    return [{"date": k, "value": v} for k, v in sorted(by_month.items())]


# ============================================================
# BANQUES CENTRALES
# ============================================================

def fetch_fed() -> RateHistory:
    today = date.today()
    start = today - timedelta(days=HISTORY_YEARS * 365 + 30)
    url = (
        "https://markets.newyorkfed.org/api/rates/unsecured/effr/"
        f"search.json?startDate={start.isoformat()}&endDate={today.isoformat()}"
    )
    payload = json.loads(get_text(url))
    observations = []
    for item in payload.get("refRates", []):
        raw_date = item.get("effectiveDate")
        lower = item.get("targetRateFrom")
        upper = item.get("targetRateTo")
        if raw_date is None or lower is None or upper is None:
            continue
        day = parse_date(raw_date, ("%Y-%m-%d",))
        lower_value = parse_number(lower)
        upper_value = parse_number(upper)
        if lower_value > upper_value:
            raise RateUpdateError("FED : limites de fourchette incohérentes.")
        observations.append(Observation(day, upper_value, format_rate(upper_value)))
    return RateHistory(
        "FED", validate_observations("FED", observations), SOURCE_URLS["FED"]
    )


def fetch_ecb() -> RateHistory:
    start_year = date.today().year - HISTORY_YEARS - 1
    url = (
        "https://data-api.ecb.europa.eu/service/data/"
        f"FM/B.U2.EUR.4F.KR.DFR.LEV?format=csvdata&startPeriod={start_year}-01-01"
    )
    reader = csv.DictReader(io.StringIO(get_text(url)))
    observations = []
    for row in reader:
        raw_date = row.get("TIME_PERIOD")
        raw_rate = row.get("OBS_VALUE")
        if not raw_date or not raw_rate:
            continue
        try:
            day = parse_date(raw_date, ("%Y-%m-%d",))
            rate = parse_number(raw_rate)
        except (ValueError, RateUpdateError):
            continue
        observations.append(Observation(day, rate, format_rate(rate)))
    return RateHistory(
        "BCE", validate_observations("BCE", observations), SOURCE_URLS["BCE"]
    )


def fetch_boe() -> RateHistory:
    start_year = date.today().year - HISTORY_YEARS - 1
    url = (
        "https://www.bankofengland.co.uk/boeapps/database/"
        f"_iadb-fromshowcolumns.asp?csv.x=1&Datefrom=01/Jan/{start_year}&Dateto=now"
        "&SeriesCodes=IUDBEDR&UsingCodes=Y&CSVF=TN"
    )
    reader = csv.reader(io.StringIO(get_text(url)))
    observations = []
    for row in reader:
        if len(row) < 2:
            continue
        try:
            day = parse_date(row[0].strip(), ("%d %b %y", "%d %b %Y", "%d/%m/%Y"))
            rate = parse_number(row[1].strip())
        except (ValueError, RateUpdateError):
            continue
        observations.append(Observation(day, rate, format_rate(rate)))
    return RateHistory(
        "BOE", validate_observations("BOE", observations), SOURCE_URLS["BOE"]
    )


BOJ_INDEX_URL = "https://www.boj.or.jp/en/mopo/mpmdeci/index.htm"
BOJ_STATEMENT_RE = re.compile(
    r"""href=["']([^"']*?k(\d{6})a\.(?:pdf|html?))["']""", re.I
)
BOJ_SUBPAGE_RE = re.compile(
    r"""href=["']([^"']*?(?:state|mpr|mpmdeci)[^"']*?(20\d{2})[^"']*?\.html?)["']""",
    re.I,
)


def extract_pdf_text(pdf_content: bytes) -> str:
    reader = PdfReader(io.BytesIO(pdf_content))
    return "\n".join(page.extract_text() or "" for page in reader.pages)


def boj_statements_from_html(html: str, base_url: str) -> dict[date, str]:
    found: dict[date, str] = {}
    for match in BOJ_STATEMENT_RE.finditer(html):
        href, raw_date = match.groups()
        try:
            day = datetime.strptime(raw_date, "%y%m%d").date()
        except ValueError:
            continue
        url = urljoin(base_url, href)
        if day not in found or not url.lower().endswith(".pdf"):
            found[day] = url
    return found


def boj_subpages(html: str, base_url: str) -> list[str]:
    pages: dict[str, int] = {}
    for match in BOJ_SUBPAGE_RE.finditer(html):
        href, year = match.groups()
        if re.search(r"k\d{6}a\.", href, re.I):
            continue
        url = urljoin(base_url, href)
        if url != base_url:
            pages[url] = int(year)
    return sorted(pages, key=lambda item: pages[item], reverse=True)[:6]


def boj_statement_text(url: str) -> str:
    if url.lower().endswith(".pdf"):
        return extract_pdf_text(get_bytes(url))
    return BeautifulSoup(get_text(url), "html.parser").get_text(" ")


def fetch_boj() -> RateHistory:
    html = get_text(BOJ_INDEX_URL)
    statements = boj_statements_from_html(html, BOJ_INDEX_URL)
    if len(statements) < 6:
        for page_url in boj_subpages(html, BOJ_INDEX_URL):
            try:
                page_html = get_text(page_url)
            except Exception as exc:
                print(f"BoJ : page ignorée ({page_url}) : {exc}", file=sys.stderr)
                continue
            for day, url in boj_statements_from_html(page_html, page_url).items():
                statements.setdefault(day, url)
    if not statements:
        raise RateUpdateError("BoJ : aucun communiqué reconnu.")

    observations = []
    for decision_date in sorted(statements, reverse=True)[:24]:
        url = statements[decision_date]
        try:
            text = re.sub(r"\s+", " ", boj_statement_text(url))
        except Exception as exc:
            print(f"BoJ : communiqué ignoré ({url}) : {exc}", file=sys.stderr)
            continue
        rate = None
        for pattern in (
            r"uncollateralized overnight call rate.{0,180}?around\s+([0-9]+(?:\.[0-9]+)?)\s+percent",
            r"uncollateralized overnight call rate.{0,180}?([0-9]+(?:\.[0-9]+)?)\s+percent",
        ):
            match = re.search(pattern, text, flags=re.I)
            if match:
                rate = parse_number(match.group(1))
                break
        if rate is not None:
            observations.append(Observation(decision_date, rate, format_rate(rate)))
    return RateHistory(
        "BOJ",
        validate_observations("BOJ", observations, max_age_days=120),
        BOJ_INDEX_URL,
    )


def fetch_boc() -> RateHistory:
    start_year = date.today().year - HISTORY_YEARS - 1
    url = (
        "https://www.bankofcanada.ca/valet/observations/"
        f"V39079/json?start_date={start_year}-01-01"
    )
    response = SESSION.get(url, timeout=TIMEOUT)
    response.raise_for_status()
    payload = response.json()
    observations = []
    for item in payload.get("observations", []):
        raw_date = item.get("d")
        raw_rate = item.get("V39079", {}).get("v")
        if not raw_date or raw_rate is None:
            continue
        day = parse_date(raw_date, ("%Y-%m-%d",))
        rate = parse_number(raw_rate)
        observations.append(Observation(day, rate, format_rate(rate)))
    return RateHistory(
        "BOC", validate_observations("BOC", observations), SOURCE_URLS["BOC"]
    )


FETCHERS: dict[str, Callable[[], RateHistory]] = {
    "FED": fetch_fed,
    "BCE": fetch_ecb,
    "BOE": fetch_boe,
    "BOJ": fetch_boj,
    "BOC": fetch_boc,
}


# ============================================================
# OBLIGATIONS 10 ANS : RENDEMENT ACTUEL + HISTORIQUE 20 ANS
# ============================================================

MONTHS_EN = (
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
)


@dataclass
class BondSource:
    name: str
    url: str
    fetch: Callable[[], list[Observation]]


def recent_start() -> date:
    return date.today() - timedelta(days=BOND_LOOKBACK_DAYS)


def treasury_observations() -> list[Observation]:
    """US Treasury : courbe des taux quotidienne officielle, colonne 10 Yr."""
    observations: list[Observation] = []
    last_error: Exception | None = None
    start = recent_start()
    for year in range(start.year, date.today().year + 1):
        url = (
            "https://home.treasury.gov/resource-center/data-chart-center/"
            f"interest-rates/daily-treasury-rates.csv/{year}/all"
            f"?type=daily_treasury_yield_curve&field_tdr_date_value={year}"
            "&page&_format=csv"
        )
        try:
            text = get_text(url).lstrip("\ufeff")
        except Exception as exc:
            last_error = exc
            continue
        for row in csv.DictReader(io.StringIO(text)):
            raw_date = row.get("Date")
            raw_value = row.get("10 Yr")
            if not raw_date or not raw_value:
                continue
            try:
                day = parse_date(raw_date, ("%m/%d/%Y",))
                value = parse_number(raw_value)
            except (ValueError, RateUpdateError):
                continue
            observations.append(Observation(day, value, format_rate(value)))
    if not observations and last_error is not None:
        raise last_error
    return [item for item in observations if item.observation_date >= start]


def boe_series_observations(series_code: str) -> list[Observation]:
    """Série quotidienne de la base de données de la Banque d'Angleterre."""
    start = recent_start()
    date_from = f"{start.day:02d}/{MONTHS_EN[start.month - 1]}/{start.year}"
    url = (
        "https://www.bankofengland.co.uk/boeapps/database/"
        "_iadb-fromshowcolumns.asp?csv.x=1"
        f"&Datefrom={date_from}&Dateto=now"
        f"&SeriesCodes={series_code}&UsingCodes=Y&CSVF=TN"
    )
    observations = []
    for row in csv.reader(io.StringIO(get_text(url))):
        if len(row) < 2:
            continue
        try:
            day = parse_date(row[0].strip(), ("%d %b %y", "%d %b %Y", "%d/%m/%Y"))
            value = parse_number(row[1].strip())
        except (ValueError, RateUpdateError):
            continue
        observations.append(Observation(day, value, format_rate(value)))
    return observations


def mof_observations() -> list[Observation]:
    """Ministère japonais des Finances : taux JGB quotidiens, colonne 10Y."""
    url = (
        "https://www.mof.go.jp/english/policy/jgbs/reference/"
        "interest_rate/jgbcme.csv"
    )
    rows = list(csv.reader(io.StringIO(get_text(url).lstrip("\ufeff"))))

    header_index = None
    for index, row in enumerate(rows):
        if row and row[0].strip().lower() == "date":
            header_index = index
            break
    if header_index is None:
        raise RateUpdateError("MOF : ligne d'en-tête (Date) introuvable.")

    header = [cell.strip() for cell in rows[header_index]]
    if "10Y" not in header:
        raise RateUpdateError("MOF : colonne 10Y introuvable.")
    column = header.index("10Y")

    start = recent_start()
    observations = []
    for row in rows[header_index + 1:]:
        if len(row) <= column:
            continue
        try:
            day = parse_date(row[0], ("%Y/%m/%d", "%Y-%m-%d"))
            value = parse_number(row[column])
        except (ValueError, RateUpdateError):
            continue
        if day >= start:
            observations.append(Observation(day, value, format_rate(value)))
    return observations


TREASURY_SOURCE = BondSource(
    name="US Treasury",
    url=(
        "https://home.treasury.gov/resource-center/data-chart-center/"
        "interest-rates/TextView?type=daily_treasury_yield_curve"
    ),
    fetch=treasury_observations,
)

BOE_GILT_SOURCE = BondSource(
    name="Bank of England IUDMNPY",
    url=(
        "https://www.bankofengland.co.uk/boeapps/database/"
        "fromshowcolumns.asp?SeriesCodes=IUDMNPY"
    ),
    fetch=lambda: boe_series_observations("IUDMNPY"),
)

MOF_SOURCE = BondSource(
    name="Japan MOF",
    url="https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/",
    fetch=mof_observations,
)


def existing_bond_item(code: str) -> dict | None:
    """Entrée actuelle du JSON des obligations (valeur précédente)."""
    if not BONDS_OUTPUT_PATH.exists():
        return None
    try:
        data = json.loads(BONDS_OUTPUT_PATH.read_text(encoding="utf-8"))
    except ValueError:
        return None
    for item in data.get("bonds", []):
        if item.get("code") == code:
            return item
    return None


def snapshot_observations(
    code: str,
    value: float,
    obs_date: date,
    change: float | None = None,
) -> list[Observation]:
    """Source qui ne donne qu'une valeur du jour (sans historique)."""
    if change is None:
        change = 0.0
        item = existing_bond_item(code)
        if item:
            try:
                prior_value = parse_number(item["rateLabel"])
                prior_date = parse_date(item["lastObservationDate"], ("%d/%m/%Y",))
                prior_change = float(item.get("lastChangePctPoints", 0.0))
            except (KeyError, ValueError, TypeError, RateUpdateError):
                pass
            else:
                if prior_date < obs_date:
                    change = round(value - prior_value, 4)
                elif prior_date == obs_date:
                    change = prior_change

    if abs(change) > 1.0:
        change = 0.0

    previous = round(value - change, 4)
    return [
        Observation(obs_date - timedelta(days=1), previous, format_rate(previous)),
        Observation(obs_date, value, format_rate(value)),
    ]


FRENCH_MONTHS = {
    "janvier": 1, "février": 2, "fevrier": 2, "mars": 3, "avril": 4,
    "mai": 5, "juin": 6, "juillet": 7, "août": 8, "aout": 8,
    "septembre": 9, "octobre": 10, "novembre": 11,
    "décembre": 12, "decembre": 12,
}


def aft_tec10_observations(code: str) -> list[Observation]:
    """Agence France Trésor : TEC 10 du jour (chiffres clés)."""
    html = get_text("https://www.aft.gouv.fr/fr")
    text = re.sub(r"\s+", " ", BeautifulSoup(html, "html.parser").get_text(" "))

    match = re.search(
        r"(\d{1,2}[.,]\d{1,3})\s*%\s*TEC\s*10\s*"
        r"(\d{1,2})(?:er)?\s+([A-Za-zÀ-ÿ]+)\s+(\d{4})",
        text,
        re.I,
    )
    if not match:
        position = text.upper().find("TEC 10")
        excerpt = (
            text[max(0, position - 60): position + 80]
            if position >= 0
            else text[:120]
        )
        raise RateUpdateError(f"AFT : TEC 10 introuvable ({excerpt!r})")

    raw_value, raw_day, raw_month, raw_year = match.groups()
    month = FRENCH_MONTHS.get(raw_month.lower())
    if month is None:
        raise RateUpdateError(f"AFT : mois non reconnu ({raw_month!r})")

    return snapshot_observations(
        code,
        parse_number(raw_value),
        date(int(raw_year), month, int(raw_day)),
    )


def bundesbank_observations(path: str) -> list[Observation]:
    """Bundesbank : rendement quotidien des Bunds à 10 ans (API CSV)."""
    start = recent_start()
    url = (
        f"https://api.statistiken.bundesbank.de/rest/data/{path}"
        f"?format=csv&lang=en&startPeriod={start.isoformat()}"
    )
    text = get_text(url).lstrip("\ufeff")
    delimiter = ";" if text.count(";") > text.count(",") else ","

    observations = []
    for row in csv.reader(io.StringIO(text), delimiter=delimiter):
        day = None
        value = None
        for cell in row:
            cell = cell.strip().strip('"')
            if day is None:
                try:
                    day = parse_date(cell, ("%Y-%m-%d",))
                    continue
                except RateUpdateError:
                    continue
            if value is None and cell and not re.search(r"[A-Za-z]", cell):
                try:
                    value = parse_number(cell)
                except (ValueError, RateUpdateError):
                    pass
        if day is not None and value is not None and day >= start:
            observations.append(Observation(day, value, format_rate(value)))

    if not observations:
        raise RateUpdateError(f"Bundesbank : aucune donnée reconnue ({text[:120]!r})")
    return observations


def cnbc_observations(code: str, symbol: str) -> list[Observation]:
    """CNBC : rendement 10 ans du jour et variation (service non officiel)."""
    url = (
        "https://quote.cnbc.com/quote-html-webservice/restQuote/symbolType/symbol"
        f"?symbols={symbol}&requestMethod=itv&noform=1&partnerId=2"
        "&fund=1&exthrs=1&output=json&events=1"
    )
    payload = json.loads(get_text(url))
    quotes = payload.get("FormattedQuoteResult", {}).get("FormattedQuote", [])
    if isinstance(quotes, dict):
        quotes = [quotes]
    item = next(
        (q for q in quotes if str(q.get("symbol", "")).upper() == symbol.upper()),
        None,
    )
    if item is None:
        raise RateUpdateError(f"CNBC : symbole {symbol} absent de la réponse")

    value = parse_number(item.get("last"))

    raw_time = str(item.get("last_time") or item.get("last_time_msec") or "")
    try:
        day = parse_date(raw_time[:10], ("%Y-%m-%d",))
    except RateUpdateError:
        raise RateUpdateError(f"CNBC : date introuvable (last_time={raw_time!r})")

    try:
        change = parse_number(item.get("change"))
    except (ValueError, RateUpdateError, TypeError):
        change = None

    return snapshot_observations(code, value, day, change)


def aft_source(code: str) -> BondSource:
    return BondSource(
        name="AFT TEC 10",
        url="https://www.aft.gouv.fr/fr",
        fetch=lambda: aft_tec10_observations(code),
    )


def bundesbank_source(path: str) -> BondSource:
    return BondSource(
        name=f"Bundesbank {path}",
        url="https://www.bundesbank.de/en/statistics/time-series-databases",
        fetch=lambda: bundesbank_observations(path),
    )


def cnbc_source(code: str, symbol: str) -> BondSource:
    return BondSource(
        name=f"CNBC {symbol}",
        url=f"https://www.cnbc.com/quotes/{symbol}",
        fetch=lambda: cnbc_observations(code, symbol),
    )


def fred_bond_history(code: str, series_id: str) -> list[Observation]:
    """Télécharge une véritable série historique FRED en CSV, sans clé API."""
    start = recent_start()
    end = date.today()
    url = (
        "https://fred.stlouisfed.org/graph/fredgraph.csv"
        f"?id={series_id}&cosd={start.isoformat()}&coed={end.isoformat()}"
    )
    text = get_text(url).lstrip("\ufeff")
    reader = csv.DictReader(io.StringIO(text))
    if not reader.fieldnames:
        raise RateUpdateError(f"{code} : en-tête CSV FRED absent.")

    date_field = next(
        (field for field in reader.fieldnames if field.strip().lower() in ("observation_date", "date")),
        None,
    )
    value_field = next((field for field in reader.fieldnames if field != date_field), None)
    if date_field is None or value_field is None:
        raise RateUpdateError(f"{code} : colonnes CSV FRED non reconnues ({reader.fieldnames}).")

    observations: list[Observation] = []
    for row in reader:
        raw_date = (row.get(date_field) or "").strip()
        raw_value = (row.get(value_field) or "").strip()
        if not raw_date or not raw_value or raw_value in (".", "NA", "N/A"):
            continue
        try:
            day = parse_date(raw_date, ("%Y-%m-%d",))
            value = parse_number(raw_value)
        except (ValueError, RateUpdateError):
            continue
        if day >= start:
            observations.append(Observation(day, value, format_rate(value)))

    # Les séries mensuelles OCDE sont publiées avec un décalage. 240 jours
    # tolèrent ce délai sans accepter une série totalement obsolète.
    return validate_observations(code, observations, max_age_days=240)


def macrosights_china_history() -> list[Observation]:
    """Historique publié par Macrosights (données sous-jacentes Stooq).

    La page indique actuellement une dernière observation au 26/08/2025.
    Cette série reste utile comme archive, mais n'est pas artificiellement
    prolongée jusqu'à la date courante.
    """
    url = "https://www.macrosights.com/data/china-10-year-bond-yield/download.csv"
    text = get_text(url).lstrip("\ufeff")
    try:
        dialect = csv.Sniffer().sniff(text[:8192], delimiters=",;\t")
        delimiter = dialect.delimiter
    except csv.Error:
        delimiter = ";" if text.count(";") > text.count(",") else ","
    observations: list[Observation] = []

    for row in csv.reader(io.StringIO(text), delimiter=delimiter):
        if len(row) < 2:
            continue
        day = None
        date_index = None
        for index, cell in enumerate(row):
            try:
                day = parse_date(
                    cell.strip().strip('"'),
                    ("%Y-%m-%d", "%d/%m/%Y", "%m/%d/%Y"),
                )
                date_index = index
                break
            except RateUpdateError:
                continue
        if day is None or date_index is None:
            continue

        value = None
        for cell in row[date_index + 1:]:
            cleaned = cell.strip().strip('"')
            if not cleaned:
                continue
            try:
                value = parse_number(cleaned)
                break
            except (ValueError, RateUpdateError):
                continue
        if value is not None and day >= recent_start():
            observations.append(Observation(day, value, format_rate(value)))

    # Archive moins récent que les flux de marché : on vérifie sa cohérence
    # mais pas sa fraîcheur comme s'il s'agissait du taux du jour.
    return validate_observations(
        "CNGB10Y",
        observations,
        max_age_days=900,
    )


BOND_HISTORY_FETCHERS: dict[str, Callable[[], list[Observation]]] = {
    "OAT10Y": lambda: fred_bond_history("OAT10Y", "IRLTLT01FRM156N"),
    "BUND10Y": lambda: fred_bond_history("BUND10Y", "IRLTLT01DEM156N"),
    "UST10Y": lambda: fred_bond_history("UST10Y", "DGS10"),
    "GILT10Y": lambda: fred_bond_history("GILT10Y", "IRLTLT01GBM156N"),
    "JGB10Y": lambda: fred_bond_history("JGB10Y", "IRLTLT01JPM156N"),
    "CNGB10Y": macrosights_china_history,
}


BOND_SOURCES: dict[str, list[BondSource]] = {
    "OAT10Y": [
        aft_source("OAT10Y"),
        cnbc_source("OAT10Y", "FR10Y-FR"),
    ],
    "BUND10Y": [
        bundesbank_source("BBK01/WT1010"),
        bundesbank_source("BBSIS/D.I.ZAR.ZI.EUR.S1311.B.A604.R10XX.R.A.A._Z._Z.A"),
        cnbc_source("BUND10Y", "DE10Y-DE"),
    ],
    "UST10Y": [
        TREASURY_SOURCE,
        cnbc_source("UST10Y", "US10Y"),
    ],
    "GILT10Y": [
        BOE_GILT_SOURCE,
        cnbc_source("GILT10Y", "GB10Y-GB"),
    ],
    "JGB10Y": [
        MOF_SOURCE,
        cnbc_source("JGB10Y", "JP10Y-JP"),
    ],
    "CNGB10Y": [
        cnbc_source("CNGB10Y", "CN10Y-CN"),
    ],
}


def check_plausible_yield(code: str, observations: list[Observation]) -> None:
    for item in observations:
        if not -2.0 <= item.value <= 20.0:
            raise RateUpdateError(
                f"{code} : rendement aberrant "
                f"({item.label} le {item.observation_date})."
            )


def fetch_bond(code: str) -> RateHistory:
    errors = []
    for source in BOND_SOURCES[code]:
        try:
            # Valeur récente et variation : flux quotidien / source de marché.
            observations = validate_observations(
                code,
                source.fetch(),
                max_age_days=BOND_MAX_AGE_DAYS,
            )
            check_plausible_yield(code, observations)

            # Historique : flux indépendant, réellement historique. On refuse
            # de publier une série mensuelle issue d'un simple snapshot.
            history_observations = BOND_HISTORY_FETCHERS[code]()
            check_plausible_yield(code, history_observations)
            history_points = build_history_20y(history_observations, HISTORY_YEARS)
            if len(history_points) < 2:
                raise RateUpdateError(
                    f"{code} : historique réel insuffisant "
                    f"({len(history_points)} point(s) mensuel(s))."
                )
        except Exception as exc:
            errors.append(f"{source.name} : {exc}")
            print(
                f"  {code} : source {source.name} en échec : {exc}",
                file=sys.stderr,
                flush=True,
            )
            continue

        print(f"  {code} : source actuelle utilisée : {source.name}", flush=True)
        print(
            f"  {code} : {len(history_points)} points mensuels historiques "
            f"({history_observations[0].observation_date} → "
            f"{history_observations[-1].observation_date})",
            flush=True,
        )
        return RateHistory(code, observations, source.url, history_observations)

    raise RateUpdateError(" | ".join(errors))


BOND_FETCHERS: dict[str, Callable[[], RateHistory]] = {
    code: (lambda code=code: fetch_bond(code)) for code in REQUIRED_BOND_CODES
}


# ============================================================
# SÉLECTION & RÉCUPÉRATION
# ============================================================

STRICT = os.environ.get("STRICT", "").strip() == "1"


def selected_codes() -> tuple[tuple[str, ...], tuple[str, ...]]:
    """Retourne (banques centrales, obligations) à mettre à jour."""
    raw = os.environ.get("ONLY_CODES", "").strip()
    if not raw:
        return REQUIRED_CODES, REQUIRED_BOND_CODES

    codes = tuple(
        c.strip().upper() for c in raw.replace(";", ",").split(",") if c.strip()
    )
    known = REQUIRED_CODES + REQUIRED_BOND_CODES
    unknown = [c for c in codes if c not in known]
    if unknown:
        raise RateUpdateError(f"ONLY_CODES contient des codes inconnus : {unknown}")

    return (
        tuple(c for c in REQUIRED_CODES if c in codes),
        tuple(c for c in REQUIRED_BOND_CODES if c in codes),
    )


def fetch_histories(
    codes: tuple[str, ...],
    fetchers: dict[str, Callable[[], RateHistory]],
    label: str,
) -> tuple[dict[str, RateHistory], dict[str, str]]:
    histories: dict[str, RateHistory] = {}
    failures: dict[str, str] = {}
    for code in codes:
        print(f"Récupération {label} {code}...", flush=True)
        try:
            history = fetchers[code]()
            last_change(history.observations)
            histories[code] = history
            latest = history.observations[-1]
            print(f"  {code} : {latest.label} ({latest.observation_date})", flush=True)
        except Exception as exc:
            msg = f"Échec de récupération pour {code} : {exc}"
            if STRICT:
                raise RateUpdateError(msg) from exc
            failures[code] = msg
            print(msg, file=sys.stderr, flush=True)
    return histories, failures


# ============================================================
# CONSTRUCTION DES JSON
# ============================================================

def merge_items(
    output_path: Path,
    root_key: str,
    required_codes: tuple[str, ...],
    new_items: list[dict],
) -> list[dict]:
    """Garde les valeurs existantes des éléments non mis à jour."""
    existing_by_code: dict[str, dict] = {}
    if output_path.exists():
        existing = json.loads(output_path.read_text(encoding="utf-8"))
        for item in existing.get(root_key, []):
            code = item.get("code")
            if code:
                cleaned = dict(item)
                cleaned.pop("decisionUrl", None)
                existing_by_code[code] = cleaned

    for item in new_items:
        code = item["code"]
        previous = existing_by_code.get(code, {})
        cleaned = dict(item)
        cleaned.pop("decisionUrl", None)
        if not cleaned.get("source"):
            fallback = previous.get("source") or previous.get("url") or ""
            if isinstance(fallback, str) and fallback.startswith(
                ("https://", "http://")
            ):
                cleaned["source"] = fallback
        if not cleaned.get("history20y") and previous.get("history20y"):
            cleaned["history20y"] = previous["history20y"]
        if not cleaned.get("historyUrl") and previous.get("historyUrl"):
            cleaned["historyUrl"] = previous["historyUrl"]
        existing_by_code[code] = cleaned

    merged = [existing_by_code[code] for code in required_codes if code in existing_by_code]
    if not merged:
        raise RateUpdateError(f"Aucune donnée disponible pour {root_key}.")
    return merged


def build_central_bank_json(histories: dict[str, RateHistory]) -> dict:
    rates = []
    for code, history in histories.items():
        latest = history.observations[-1]
        change, change_date = last_change(history.observations)
        rates.append({
            "code": code,
            "bankName": DEFAULTS[code]["bankName"],
            "zone": DEFAULTS[code]["zone"],
            "rateLabel": latest.label,
            "lastChangePctPoints": change,
            "lastDecisionDate": format_date_fr(change_date),
            "source": history.source,
            "historyUrl": HISTORY_URLS.get(code, history.source),
            "history20y": build_history_20y(history.observations, HISTORY_YEARS),
        })
    merged = merge_items(OUTPUT_PATH, "rates", REQUIRED_CODES, rates)
    return {
        "updatedAt": datetime.now(timezone.utc).date().isoformat(),
        "rates": merged,
    }


def build_bonds_json(histories: dict[str, RateHistory]) -> dict:
    bonds = []
    for code, history in histories.items():
        latest = history.observations[-1]
        change, _ = last_change(history.observations)
        bonds.append({
            "code": code,
            "name": BOND_DEFAULTS[code]["name"],
            "zone": BOND_DEFAULTS[code]["zone"],
            "rateLabel": latest.label,
            "lastChangePctPoints": change,
            "lastObservationDate": format_date_fr(latest.observation_date),
            "source": history.source,
            "historyUrl": BOND_HISTORY_URLS.get(code, history.source),
            # Ne jamais construire l'historique obligataire à partir du
            # snapshot du taux du jour (ex. CNBC/AFT : 1 ou 2 jours seulement).
            "history20y": build_history_20y(
                history.history_observations or [], HISTORY_YEARS
            ),
        })
    merged = merge_items(BONDS_OUTPUT_PATH, "bonds", REQUIRED_BOND_CODES, bonds)
    return {
        "updatedAt": datetime.now(timezone.utc).date().isoformat(),
        "bonds": merged,
    }


def write_json_atomic(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_suffix(".json.tmp")
    serialized = json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False)
    json.loads(serialized)
    tmp_path.write_text(serialized + "\n", encoding="utf-8")
    tmp_path.replace(path)


# ============================================================
# MAIN
# ============================================================

def main() -> int:
    try:
        cb_codes, bond_codes = selected_codes()
    except Exception as exc:
        print(f"ERREUR : {exc}", file=sys.stderr)
        return 1

    if (cb_codes, bond_codes) != (REQUIRED_CODES, REQUIRED_BOND_CODES):
        print(
            "MODE TEST : "
            + ", ".join(cb_codes + bond_codes)
            + " uniquement."
        )

    warnings: dict[str, str] = {}
    errors: list[str] = []
    written: list[Path] = []

    if cb_codes:
        try:
            histories, failures = fetch_histories(
                cb_codes, FETCHERS, "banque centrale"
            )
            if not histories and not OUTPUT_PATH.exists():
                raise RateUpdateError(
                    "Aucune banque centrale récupérée et aucun JSON existant."
                )
            write_json_atomic(OUTPUT_PATH, build_central_bank_json(histories))
            warnings.update(failures)
            written.append(OUTPUT_PATH)
        except Exception as exc:
            errors.append(f"Banques centrales : {exc}")

    if bond_codes:
        try:
            histories, failures = fetch_histories(
                bond_codes, BOND_FETCHERS, "obligation"
            )
            if not histories and not BONDS_OUTPUT_PATH.exists():
                raise RateUpdateError(
                    "Aucune obligation récupérée et aucun JSON existant."
                )
            write_json_atomic(BONDS_OUTPUT_PATH, build_bonds_json(histories))
            warnings.update(failures)
            written.append(BONDS_OUTPUT_PATH)
        except Exception as exc:
            errors.append(f"Obligations : {exc}")

    print()
    for message in warnings.values():
        print(f"::warning::{message}")
    for message in errors:
        print(f"::error::{message}", file=sys.stderr)

    if warnings:
        print(
            "ATTENTION : anciennes valeurs conservées pour : "
            + ", ".join(warnings)
        )

    if not written or (STRICT and errors):
        print("ERREUR : mise à jour incomplète.", file=sys.stderr)
        return 1

    print("Mise à jour terminée : " + ", ".join(str(path) for path in written))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())