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
# scripts/update_central_bank_rates.py -> racine du repo -> api/
API_DIR = Path(__file__).resolve().parent.parent / "api"
OUTPUT_PATH = API_DIR / "central-bank-rates.json"
BONDS_OUTPUT_PATH = API_DIR / "bond-rates.json"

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
    "OAT10Y": {
        "name": "OAT 10 ans",
        "zone": "France",
        "source": "https://www.aft.gouv.fr/",
    },
    "BUND10Y": {
        "name": "Bund 10 ans",
        "zone": "Allemagne",
        "source": "https://www.bundesbank.de/",
    },
    "UST10Y": {
        "name": "US Treasury 10 ans",
        "zone": "États-Unis",
        "source": (
            "https://home.treasury.gov/resource-center/data-chart-center/"
            "interest-rates/TextView?type=daily_treasury_yield_curve"
        ),
    },
    "GILT10Y": {
        "name": "Gilt 10 ans",
        "zone": "Royaume-Uni",
        "source": "https://www.bankofengland.co.uk/",
    },
    "JGB10Y": {
        "name": "JGB 10 ans",
        "zone": "Japon",
        "source": (
            "https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/"
        ),
    },
    "CNGB10Y": {
        "name": "Obligation d'État 10 ans",
        "zone": "Chine",
        "source": "https://www.chinabond.com.cn/",
    },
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
    if not observations:
        raise RateUpdateError(f"{code} : aucune observation récupérée.")

    observations.sort(key=lambda item: item.observation_date)
    unique: dict[date, Observation] = {}

    for item in observations:
        if item.observation_date > date.today() + timedelta(days=max_future_days):
            print(
                f"{code} : date future ignorée ({item.observation_date}, {item.label}).",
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
            f"{code} : dernière observation trop ancienne ({result[-1].observation_date})."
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


# ============================================================
# BANQUES CENTRALES
# ============================================================

def fetch_fed() -> RateHistory:
    today = date.today()
    start = today - timedelta(days=3 * 365)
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
    return RateHistory("FED", validate_observations("FED", observations), SOURCE_URLS["FED"])


def fetch_ecb() -> RateHistory:
    url = (
        "https://data-api.ecb.europa.eu/service/data/"
        "FM/B.U2.EUR.4F.KR.DFR.LEV?format=csvdata&startPeriod=2022-01-01"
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
    return RateHistory("BCE", validate_observations("BCE", observations), SOURCE_URLS["BCE"])


def fetch_boe() -> RateHistory:
    url = (
        "https://www.bankofengland.co.uk/boeapps/database/"
        "_iadb-fromshowcolumns.asp?csv.x=1&Datefrom=01/Jan/1975&Dateto=now"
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
    return RateHistory("BOE", validate_observations("BOE", observations), SOURCE_URLS["BOE"])


BOJ_INDEX_URL = "https://www.boj.or.jp/en/mopo/mpmdeci/index.htm"
BOJ_STATEMENT_RE = re.compile(r"""href=["']([^"']*?k(\d{6})a\.(?:pdf|html?))["']""", re.I)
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
    return RateHistory("BOJ", validate_observations("BOJ", observations, max_age_days=120), BOJ_INDEX_URL)


def fetch_boc() -> RateHistory:
    url = "https://www.bankofcanada.ca/valet/observations/V39079/json?start_date=2000-01-01"
    payload = SESSION.get(url, timeout=TIMEOUT).json()
    observations = []
    for item in payload.get("observations", []):
        raw_date = item.get("d")
        raw_rate = item.get("V39079", {}).get("v")
        if not raw_date or raw_rate is None:
            continue
        day = parse_date(raw_date, ("%Y-%m-%d",))
        rate = parse_number(raw_rate)
        observations.append(Observation(day, rate, format_rate(rate)))
    return RateHistory("BOC", validate_observations("BOC", observations), SOURCE_URLS["BOC"])


FETCHERS: dict[str, Callable[[], RateHistory]] = {
    "FED": fetch_fed,
    "BCE": fetch_ecb,
    "BOE": fetch_boe,
    "BOJ": fetch_boj,
    "BOC": fetch_boc,
}


# ============================================================
# OBLIGATIONS 10 ANS (ECB SDW / FRED)
# ============================================================

def _fetch_ecb_bond_yield(code: str, series_key: str, source_url: str) -> RateHistory:
    url = (
        "https://data-api.ecb.europa.eu/service/data/"
        f"IRS/{series_key}?format=csvdata&startPeriod=2024-01-01"
    )
    reader = csv.DictReader(io.StringIO(get_text(url)))
    observations = []
    for row in reader:
        raw_date = row.get("TIME_PERIOD")
        raw_val = row.get("OBS_VALUE")
        if not raw_date or not raw_val:
            continue
        try:
            day = parse_date(raw_date, ("%Y-%m-%d",))
            val = parse_number(raw_val)
        except (ValueError, RateUpdateError):
            continue
        observations.append(Observation(day, val, format_rate(val)))
    return RateHistory(code, validate_observations(code, observations, max_age_days=30), source_url)


def _fetch_fred_csv(code: str, series_id: str, source_url: str) -> RateHistory:
    url = f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={series_id}"
    reader = csv.reader(io.StringIO(get_text(url)))
    next(reader, None)
    observations = []
    for row in reader:
        if len(row) < 2 or row[1] in ("", "."):
            continue
        try:
            day = parse_date(row[0].strip(), ("%Y-%m-%d",))
            val = parse_number(row[1].strip())
        except (ValueError, RateUpdateError):
            continue
        observations.append(Observation(day, val, format_rate(val)))
    return RateHistory(code, validate_observations(code, observations, max_age_days=30), source_url)


BOND_FETCHERS: dict[str, Callable[[], RateHistory]] = {
    "OAT10Y": lambda: _fetch_ecb_bond_yield(
        "OAT10Y", "M.FR.L.L40.CI.0000.EUR.N.Z", BOND_DEFAULTS["OAT10Y"]["source"]
    ),
    "BUND10Y": lambda: _fetch_ecb_bond_yield(
        "BUND10Y", "M.DE.L.L40.CI.0000.EUR.N.Z", BOND_DEFAULTS["BUND10Y"]["source"]
    ),
    "UST10Y": lambda: _fetch_fred_csv("UST10Y", "DGS10", BOND_DEFAULTS["UST10Y"]["source"]),
    "GILT10Y": lambda: _fetch_fred_csv("GILT10Y", "IRLTLT01GBM156N", BOND_DEFAULTS["GILT10Y"]["source"]),
    "JGB10Y": lambda: _fetch_fred_csv("JGB10Y", "IRLTLT01JPM156N", BOND_DEFAULTS["JGB10Y"]["source"]),
    "CNGB10Y": lambda: _fetch_fred_csv("CNGB10Y", "IRLTLT01CNM156N", BOND_DEFAULTS["CNGB10Y"]["source"]),
}


# ============================================================
# SÉLECTION & RÉCUPÉRATION
# ============================================================

STRICT = os.environ.get("STRICT", "").strip() == "1"


def selected_codes() -> tuple[str, ...]:
    raw = os.environ.get("ONLY_CODES", "").strip()
    if not raw:
        return REQUIRED_CODES
    codes = tuple(c.strip().upper() for c in raw.replace(";", ",").split(",") if c.strip())
    unknown = [c for c in codes if c not in REQUIRED_CODES]
    if unknown:
        raise RateUpdateError(f"ONLY_CODES contient des codes inconnus : {unknown}")
    return tuple(c for c in REQUIRED_CODES if c in codes)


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


def merge_items(
    output_path: Path,
    root_key: str,
    required_codes: tuple[str, ...],
    new_items: list[dict],
) -> list[dict]:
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
        prev = existing_by_code.get(code, {})
        cleaned = dict(item)
        cleaned.pop("decisionUrl", None)
        if not cleaned.get("source"):
            fallback = prev.get("source") or prev.get("decisionUrl") or prev.get("url") or ""
            if isinstance(fallback, str) and fallback.startswith(("https://", "http://")):
                cleaned["source"] = fallback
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
        })
    merged = merge_items(OUTPUT_PATH, "rates", REQUIRED_CODES, rates)
    return {"updatedAt": datetime.now(timezone.utc).date().isoformat(), "rates": merged}


def build_bonds_json(histories: dict[str, RateHistory]) -> dict:
    bonds = []
    for code, history in histories.items():
        latest = history.observations[-1]
        change, obs_date = last_change(history.observations)
        defaults = BOND_DEFAULTS[code]
        bonds.append({
            "code": code,
            "name": defaults["name"],
            "zone": defaults["zone"],
            "rateLabel": latest.label,
            "lastChangePctPoints": change,
            "lastObservationDate": format_date_fr(obs_date),
            "source": history.source,
        })
    merged = merge_items(BONDS_OUTPUT_PATH, "bonds", REQUIRED_BOND_CODES, bonds)
    return {"updatedAt": datetime.now(timezone.utc).date().isoformat(), "bonds": merged}


def write_json_atomic(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_suffix(".json.tmp")
    serialized = json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False)
    json.loads(serialized)
    tmp_path.write_text(serialized + "\n", encoding="utf-8")
    tmp_path.replace(path)


def main() -> int:
    try:
        codes = selected_codes()
        cb_histories, cb_failures = fetch_histories(codes, FETCHERS, "banque centrale")
        if not cb_histories and not OUTPUT_PATH.exists():
            raise RateUpdateError("Aucune banque centrale récupérée et aucun JSON existant.")
        cb_payload = build_central_bank_json(cb_histories)
        write_json_atomic(OUTPUT_PATH, cb_payload)

        bond_histories, bond_failures = fetch_histories(
            REQUIRED_BOND_CODES, BOND_FETCHERS, "obligation"
        )
        if not bond_histories and not BONDS_OUTPUT_PATH.exists():
            raise RateUpdateError("Aucune obligation récupérée et aucun JSON existant.")
        bond_payload = build_bonds_json(bond_histories)
        write_json_atomic(BONDS_OUTPUT_PATH, bond_payload)

        print(f"Mise à jour terminée : {OUTPUT_PATH} et {BONDS_OUTPUT_PATH}")
        for code, msg in {**cb_failures, **bond_failures}.items():
            print(f"::warning::{code}: {msg}")
        return 0
    except Exception as exc:
        print(f"ERREUR : {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())