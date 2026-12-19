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
# scripts/update_central_bank_rates.py -> racine du repo -> api/
OUTPUT_PATH = (
    Path(__file__).resolve().parent.parent
    / "api"
    / "central-bank-rates.json"
)

TIMEOUT = (10, 45)

# Un taux déjà décidé compte même si son entrée en vigueur est proche :
# on accepte des observations datées jusqu'à N jours dans le futur.
MAX_FUTURE_DAYS = 14

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/124.0 Safari/537.36"
    ),
    "Accept": "*/*",
    "Accept-Language": "en-GB,en;q=0.9",
}

REQUIRED_CODES = ("FED", "BCE", "BOE", "BOJ", "BOC", "BNS")

DEFAULTS = {
    "FED": {
        "bankName": "Réserve fédérale",
        "zone": "États-Unis",
    },
    "BCE": {
        "bankName": "Banque centrale européenne",
        "zone": "Zone euro",
    },
    "BOE": {
        "bankName": "Banque d'Angleterre",
        "zone": "Royaume-Uni",
    },
    "BOJ": {
        "bankName": "Banque du Japon",
        "zone": "Japon",
    },
    "BOC": {
        "bankName": "Banque du Canada",
        "zone": "Canada",
    },
    "BNS": {
        "bankName": "Banque nationale suisse",
        "zone": "Suisse",
    },
}

SOURCE_URLS = {
    "FED": (
        "https://www.newyorkfed.org/markets/reference-rates/effr"
    ),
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
    "BNS": (
        "https://data.snb.ch/en/topics/snb/cube/snbgwdzid"
    ),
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
    # Plusieurs séries (BCE, BoE, BoC...) n'ont qu'une ligne par
    # changement de taux : la dernière observation peut dater de
    # plusieurs mois sans que les données soient périmées.

    if not observations:
        raise RateUpdateError(
            f"{code} : aucune observation récupérée."
        )

    observations.sort(key=lambda item: item.observation_date)

    unique = {}

    for item in observations:
        if item.observation_date > date.today() + timedelta(
            days=max_future_days
        ):
            print(
                f"{code} : date future ignorée "
                f"({item.observation_date}, {item.label}).",
                file=sys.stderr,
            )
            continue

        if not math.isfinite(item.value):
            raise RateUpdateError(
                f"{code} : taux non numérique."
            )

        unique[item.observation_date] = item

    result = list(unique.values())

    if not result:
        raise RateUpdateError(
            f"{code} : aucune observation valide (toutes dans le futur ?)."
        )

    if len(result) < 2:
        raise RateUpdateError(
            f"{code} : historique insuffisant."
        )

    if (date.today() - result[-1].observation_date).days > max_age_days:
        raise RateUpdateError(
            f"{code} : dernière observation trop ancienne "
            f"({result[-1].observation_date})."
        )

    return result


def last_change(
    observations: list[Observation],
) -> tuple[float, date]:

    if len(observations) < 2:
        raise RateUpdateError("Historique insuffisant.")

    for index in range(len(observations) - 1, 0, -1):
        previous = observations[index - 1]
        current_item = observations[index]

        if not math.isclose(
            current_item.value,
            previous.value,
            abs_tol=0.0000001,
        ):
            difference = current_item.value - previous.value

            return (
                round(difference, 4),
                current_item.observation_date,
            )

    raise RateUpdateError(
        "Impossible de trouver une variation historique."
    )


def format_rate(value: float) -> str:
    return f"{value:.2f}%"


def format_date_fr(value: date) -> str:
    return value.strftime("%d/%m/%Y")


# ============================================================
# FEDERAL RESERVE
# Source : API de la NY Fed (fourchette cible des Fed Funds)
# ============================================================

def fetch_fed() -> RateHistory:

    today = date.today()
    start = today - timedelta(days=3 * 365)

    url = (
        "https://markets.newyorkfed.org/api/rates/unsecured/effr/"
        f"search.json?startDate={start.isoformat()}"
        f"&endDate={today.isoformat()}"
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
            raise RateUpdateError(
                "FED : limites de fourchette incohérentes."
            )

        # L'appli n'accepte qu'une seule valeur : on retient la borne
        # haute de la fourchette cible (chiffre le plus souvent cité).
        observations.append(
            Observation(
                day,
                upper_value,
                format_rate(upper_value),
            )
        )

    return RateHistory(
        code="FED",
        observations=validate_observations("FED", observations),
        source=SOURCE_URLS["FED"],
    )


# ============================================================
# BCE
# Source : ECB Data Portal (API officielle)
# Série FM.B.U2.EUR.4F.KR.DFR.LEV = taux de la facilité de dépôt
# ============================================================

def fetch_ecb() -> RateHistory:

    url = (
        "https://data-api.ecb.europa.eu/service/data/"
        "FM/B.U2.EUR.4F.KR.DFR.LEV"
        "?format=csvdata&startPeriod=2022-01-01"
    )

    content = get_text(url)

    reader = csv.DictReader(io.StringIO(content))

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

        observations.append(
            Observation(day, rate, format_rate(rate))
        )

    return RateHistory(
        code="BCE",
        observations=validate_observations("BCE", observations),
        source=SOURCE_URLS["BCE"],
    )


# ============================================================
# BANK OF ENGLAND
# Source : série IUDBEDR
# ============================================================

def fetch_boe() -> RateHistory:

    url = (
        "https://www.bankofengland.co.uk/boeapps/database/"
        "_iadb-fromshowcolumns.asp"
        "?csv.x=1"
        "&Datefrom=01/Jan/1975"
        "&Dateto=now"
        "&SeriesCodes=IUDBEDR"
        "&UsingCodes=Y"
        "&CSVF=TN"
    )

    content = get_text(url)

    reader = csv.reader(io.StringIO(content))

    observations = []

    for row in reader:
        if len(row) < 2:
            continue

        raw_date = row[0].strip()
        raw_rate = row[1].strip()

        try:
            day = parse_date(
                raw_date,
                (
                    "%d %b %y",
                    "%d %b %Y",
                    "%d/%m/%Y",
                ),
            )

            rate = parse_number(raw_rate)

        except (ValueError, RateUpdateError):
            continue

        observations.append(
            Observation(day, rate, format_rate(rate))
        )

    return RateHistory(
        code="BOE",
        observations=validate_observations("BOE", observations),
        source=SOURCE_URLS["BOE"],
    )


# ============================================================
# BANK OF JAPAN
# Source : communiqués officiels PDF
# ============================================================

BOJ_INDEX_URL = (
    "https://www.boj.or.jp/en/mopo/mpmdeci/index.htm"
)


def extract_pdf_text(pdf_content: bytes) -> str:

    reader = PdfReader(io.BytesIO(pdf_content))

    return "\n".join(
        page.extract_text() or ""
        for page in reader.pages
    )


BOJ_STATEMENT_RE = re.compile(
    r"""href=["']([^"']*?k(\d{6})a\.(?:pdf|html?))["']""",
    re.IGNORECASE,
)

BOJ_SUBPAGE_RE = re.compile(
    r"""href=["']([^"']*?(?:state|mpr|mpmdeci)[^"']*?(20\d{2})[^"']*?\.html?)["']""",
    re.IGNORECASE,
)


def boj_statements_from_html(html: str, base_url: str) -> dict[date, str]:
    """Trouve les communiqués (PDF ou HTML) dans une page."""

    found: dict[date, str] = {}

    for match in BOJ_STATEMENT_RE.finditer(html):
        href, raw_date = match.groups()

        try:
            day = datetime.strptime(raw_date, "%y%m%d").date()
        except ValueError:
            continue

        url = urljoin(base_url, href)

        # On préfère la version HTML : texte plus fiable que le PDF.
        if day not in found or not url.lower().endswith(".pdf"):
            found[day] = url

    return found


def boj_subpages(html: str, base_url: str) -> list[str]:
    """Pages annuelles possibles (state_2026, mpr_2025...)."""

    pages: dict[str, int] = {}

    for match in BOJ_SUBPAGE_RE.finditer(html):
        href, year = match.groups()

        if re.search(r"k\d{6}a\.", href, re.IGNORECASE):
            continue

        url = urljoin(base_url, href)

        if url != base_url:
            pages[url] = int(year)

    ordered = sorted(pages, key=lambda item: pages[item], reverse=True)

    return ordered[:6]


def boj_statement_text(url: str) -> str:

    if url.lower().endswith(".pdf"):
        return extract_pdf_text(get_bytes(url))

    soup = BeautifulSoup(get_text(url), "html.parser")

    return soup.get_text(" ")


def describe_boj_page(html: str) -> str:
    """Message de diagnostic : ce que la page contient réellement."""

    soup = BeautifulSoup(html, "html.parser")

    title = soup.title.get_text(strip=True) if soup.title else "(sans titre)"

    hrefs = [link["href"] for link in soup.find_all("a", href=True)]

    sample = [
        href
        for href in hrefs
        if "mpmdeci" in href.lower() or href.lower().endswith(".pdf")
    ][:8]

    return (
        "BoJ : aucun communiqué reconnu. "
        f"Titre de la page : {title!r} ; {len(html)} caractères ; "
        f"{len(hrefs)} liens ; exemples : {sample}"
    )


def fetch_boj() -> RateHistory:

    html = get_text(BOJ_INDEX_URL)

    statements = boj_statements_from_html(html, BOJ_INDEX_URL)

    # Peu de communiqués sur la page principale : on explore
    # les pages annuelles.
    if len(statements) < 6:
        for page_url in boj_subpages(html, BOJ_INDEX_URL):
            try:
                page_html = get_text(page_url)
            except Exception as exc:
                print(
                    f"BoJ : page ignorée ({page_url}) : {exc}",
                    file=sys.stderr,
                )
                continue

            for day, url in boj_statements_from_html(
                page_html, page_url
            ).items():
                statements.setdefault(day, url)

    if not statements:
        raise RateUpdateError(describe_boj_page(html))

    observations = []

    # On lit les communiqués les plus récents.
    for decision_date in sorted(statements, reverse=True)[:24]:

        url = statements[decision_date]

        try:
            text = boj_statement_text(url)

        except Exception as exc:
            print(
                f"BoJ : communiqué ignoré ({url}) : {exc}",
                file=sys.stderr,
            )
            continue

        normalized = re.sub(r"\s+", " ", text)

        patterns = (
            r"uncollateralized overnight call rate"
            r".{0,180}?around\s+([0-9]+(?:\.[0-9]+)?)\s+percent",

            r"uncollateralized overnight call rate"
            r".{0,180}?([0-9]+(?:\.[0-9]+)?)\s+percent",
        )

        rate = None

        for pattern in patterns:
            match = re.search(
                pattern,
                normalized,
                flags=re.IGNORECASE,
            )

            if match:
                rate = parse_number(match.group(1))
                break

        if rate is None:
            continue

        observations.append(
            Observation(
                decision_date,
                rate,
                format_rate(rate),
            )
        )

    return RateHistory(
        code="BOJ",
        observations=validate_observations(
            "BOJ", observations, max_age_days=120
        ),
        source=BOJ_INDEX_URL,
    )


# ============================================================
# BANK OF CANADA
# Source : API Valet, série V39079
# ============================================================

def fetch_boc() -> RateHistory:

    url = (
        "https://www.bankofcanada.ca/valet/observations/"
        "V39079/json?start_date=2000-01-01"
    )

    response = SESSION.get(url, timeout=TIMEOUT)
    response.raise_for_status()

    payload = response.json()

    observations = []

    for item in payload.get("observations", []):

        raw_date = item.get("d")
        value_object = item.get("V39079", {})

        raw_rate = value_object.get("v")

        if not raw_date or raw_rate is None:
            continue

        day = parse_date(raw_date, ("%Y-%m-%d",))
        rate = parse_number(raw_rate)

        observations.append(
            Observation(day, rate, format_rate(rate))
        )

    return RateHistory(
        code="BOC",
        observations=validate_observations("BOC", observations),
        source=SOURCE_URLS["BOC"],
    )


# ============================================================
# BANQUE NATIONALE SUISSE
# Source : API officielle du portail SNB
# Série LZ = SNB policy rate
# Le CSV commence par des lignes de métadonnées : on cherche
# la ligne d'en-tête (Date;D0;Value) avant de lire les données.
# ============================================================

def fetch_bns() -> RateHistory:

    url = (
        "https://data.snb.ch/api/cube/snbgwdzid/"
        "data/csv/en?dimSel=D0(LZ)"
    )

    content = get_text(url).lstrip("\ufeff")
    lines = content.splitlines()

    header_index = None

    for index, line in enumerate(lines):
        first = re.split(r"[;,\t]", line)[0].strip().strip('"').lower()

        if first in ("date", "time", "day"):
            header_index = index
            break

    if header_index is None:
        raise RateUpdateError(
            "BNS : ligne d'en-tête (Date) introuvable dans le CSV."
        )

    table = "\n".join(lines[header_index:])

    try:
        dialect = csv.Sniffer().sniff(table[:4096], delimiters=",;\t")
    except csv.Error:
        dialect = csv.excel

    reader = csv.DictReader(io.StringIO(table), dialect=dialect)

    observations = []

    for row in reader:

        normalized = {
            str(key).strip().lower(): (value or "").strip()
            for key, value in row.items()
            if key is not None
        }

        raw_date = (
            normalized.get("date")
            or normalized.get("time")
            or normalized.get("day")
        )

        raw_rate = (
            normalized.get("value")
            or normalized.get("lz")
            or normalized.get("obs_value")
        )

        series = normalized.get("d0")

        if series and series.upper() != "LZ":
            continue

        if not raw_date or not raw_rate:
            continue

        try:
            day = parse_date(
                raw_date,
                (
                    "%Y-%m-%d",
                    "%d.%m.%Y",
                    "%d/%m/%Y",
                    "%Y-%m",
                ),
            )

            rate = parse_number(raw_rate)

        except (ValueError, RateUpdateError):
            continue

        observations.append(
            Observation(day, rate, format_rate(rate))
        )

    return RateHistory(
        code="BNS",
        observations=validate_observations(
            "BNS", observations, max_age_days=400
        ),
        source=SOURCE_URLS["BNS"],
    )


# ============================================================
# RÉCUPÉRATION GLOBALE
# ============================================================

FETCHERS = {
    "FED": fetch_fed,
    "BCE": fetch_ecb,
    "BOE": fetch_boe,
    "BOJ": fetch_boj,
    "BOC": fetch_boc,
    "BNS": fetch_bns,
}


def selected_codes() -> tuple[str, ...]:
    """Mode test : ONLY_CODES=FED (ou FED,BCE) limite la mise à jour."""

    raw = os.environ.get("ONLY_CODES", "").strip()

    if not raw:
        return REQUIRED_CODES

    codes = tuple(
        item.strip().upper()
        for item in raw.replace(";", ",").split(",")
        if item.strip()
    )

    unknown = [code for code in codes if code not in REQUIRED_CODES]

    if unknown:
        raise RateUpdateError(
            f"ONLY_CODES contient des codes inconnus : {unknown}"
        )

    return tuple(code for code in REQUIRED_CODES if code in codes)


STRICT = os.environ.get("STRICT", "").strip() == "1"


def fetch_all_rates(
    codes: tuple[str, ...] = REQUIRED_CODES,
) -> tuple[dict[str, RateHistory], dict[str, str]]:
    """Retourne (taux récupérés, erreurs par banque).

    Par défaut, une banque en échec garde sa valeur précédente dans
    le JSON. Avec STRICT=1, la moindre erreur annule tout.
    """

    histories = {}
    failures = {}

    for code in codes:

        print(f"Récupération du taux {code}...", flush=True)

        try:
            history = FETCHERS[code]()

            if history.code != code:
                raise RateUpdateError(
                    f"Code incorrect pour {code}."
                )

            # Vérifie qu'une variation historique existe.
            last_change(history.observations)

            histories[code] = history

            latest = history.observations[-1]

            print(
                f"  {code} : {latest.label} "
                f"(date source : {latest.observation_date})",
                flush=True,
            )

        except Exception as exc:
            message = f"Échec de récupération pour {code} : {exc}"

            if STRICT:
                raise RateUpdateError(message) from exc

            failures[code] = message
            print(message, file=sys.stderr, flush=True)

    if not histories:
        raise RateUpdateError(
            "Aucune banque centrale n'a pu être récupérée."
        )

    return histories, failures


# ============================================================
# CONSTRUCTION DU JSON
# ============================================================

def merge_with_existing(
    new_rates: list[dict],
    required_existing: tuple[str, ...] = (),
) -> list[dict]:
    """Garde les valeurs existantes des banques non mises à jour."""

    if not OUTPUT_PATH.exists():
        raise RateUpdateError(
            "JSON existant introuvable : impossible de conserver "
            "les anciennes valeurs. Lance une mise à jour complète."
        )

    existing = json.loads(OUTPUT_PATH.read_text(encoding="utf-8"))

    by_code = {
        item.get("code"): item
        for item in existing.get("rates", [])
    }

    missing = [code for code in required_existing if code not in by_code]

    if missing:
        raise RateUpdateError(
            "Aucune ancienne valeur disponible pour : "
            + ", ".join(missing)
        )

    for item in new_rates:
        by_code[item["code"]] = item

    return [by_code[code] for code in REQUIRED_CODES if code in by_code]


def build_json(
    histories: dict[str, RateHistory],
    codes: tuple[str, ...] = REQUIRED_CODES,
    failures: dict[str, str] | None = None,
) -> dict:

    rates = []

    for code in codes:

        if code not in histories:
            continue

        history = histories[code]
        observations = history.observations

        latest = observations[-1]

        change, change_date = last_change(observations)

        rates.append({
            "code": code,
            "bankName": DEFAULTS[code]["bankName"],
            "zone": DEFAULTS[code]["zone"],
            "rateLabel": latest.label,
            "lastChangePctPoints": change,
            "lastDecisionDate": format_date_fr(change_date),
            "source": history.source,
        })

    if {item["code"] for item in rates} != set(REQUIRED_CODES):
        rates = merge_with_existing(rates, tuple(failures or ()))

    return {
        "updatedAt": datetime.now(timezone.utc).date().isoformat(),
        "rates": rates,
    }


# ============================================================
# ÉCRITURE SÉCURISÉE
# ============================================================

def write_json(payload: dict) -> None:

    OUTPUT_PATH.parent.mkdir(
        parents=True,
        exist_ok=True,
    )

    temporary_path = OUTPUT_PATH.with_suffix(".json.tmp")

    serialized = json.dumps(
        payload,
        ensure_ascii=False,
        indent=2,
        allow_nan=False,
    )

    # Vérification du JSON avant remplacement.
    json.loads(serialized)

    temporary_path.write_text(
        serialized + "\n",
        encoding="utf-8",
    )

    temporary_path.replace(OUTPUT_PATH)


# ============================================================
# MAIN
# ============================================================

def main() -> int:

    try:
        codes = selected_codes()

        if codes != REQUIRED_CODES:
            print(f"MODE TEST : mise à jour de {', '.join(codes)} uniquement.")

        histories, failures = fetch_all_rates(codes)

        payload = build_json(histories, codes, failures)

        write_json(payload)

        print()
        print("Mise à jour terminée.")
        print(f"Fichier : {OUTPUT_PATH}")

        if failures:
            print()
            print(
                "ATTENTION : anciennes valeurs conservées pour : "
                + ", ".join(failures)
            )

            for message in failures.values():
                print(f"::warning::{message}")

        return 0

    except Exception as exc:

        print()
        print("ERREUR : aucune mise à jour du JSON effectuée.")
        print(str(exc), file=sys.stderr)

        return 1


if __name__ == "__main__":
    raise SystemExit(main())
