from __future__ import annotations

import csv
import io
import json
import math
import re
import sys
from dataclasses import dataclass
from datetime import date, datetime, timezone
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

TIMEOUT = 60

HEADERS = {
    "User-Agent": "CentralBankRatesUpdater/1.0",
    "Accept": "*/*",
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
        "https://fred.stlouisfed.org/series/DFEDTARL"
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
        "https://www.bankofcanada.ca/valet/observations/V39079/json"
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
    total=4,
    connect=4,
    read=4,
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
) -> list[Observation]:

    if not observations:
        raise RateUpdateError(
            f"{code} : aucune observation récupérée."
        )

    observations.sort(key=lambda item: item.observation_date)

    unique = {}

    for item in observations:
        if item.observation_date > date.today():
            raise RateUpdateError(
                f"{code} : date future détectée."
            )

        if not math.isfinite(item.value):
            raise RateUpdateError(
                f"{code} : taux non numérique."
            )

        unique[item.observation_date] = item

    result = list(unique.values())

    if len(result) < 2:
        raise RateUpdateError(
            f"{code} : historique insuffisant."
        )

    if (date.today() - result[-1].observation_date).days > 60:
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
# Sources : FRED, séries DFEDTARL et DFEDTARU
# ============================================================

def fetch_fed() -> RateHistory:

    # cosd = date de début : réduit la taille du fichier téléchargé
    url = (
        "https://fred.stlouisfed.org/graph/fredgraph.csv"
        "?id=DFEDTARL,DFEDTARU&cosd=2015-01-01"
    )

    content = get_text(url)

    reader = csv.DictReader(io.StringIO(content))

    observations = []

    for row in reader:
        raw_date = row.get("observation_date") or row.get("DATE")

        if not raw_date:
            continue

        lower = row.get("DFEDTARL")
        upper = row.get("DFEDTARU")

        if not lower or not upper:
            continue

        if lower == "." or upper == ".":
            continue

        day = parse_date(raw_date, ("%Y-%m-%d",))

        lower_value = parse_number(lower)
        upper_value = parse_number(upper)

        if lower_value > upper_value:
            raise RateUpdateError(
                "FED : limites de fourchette incohérentes."
            )

        midpoint = (lower_value + upper_value) / 2

        label = (
            f"{lower_value:.2f}-{upper_value:.2f}%"
        )

        observations.append(
            Observation(day, midpoint, label)
        )

    return RateHistory(
        code="FED",
        observations=validate_observations("FED", observations),
        source=SOURCE_URLS["FED"],
    )


# ============================================================
# BCE
# Source : tableau officiel des taux directeurs
# Taux retenu : facilité de dépôt
# ============================================================

def fetch_ecb() -> RateHistory:

    url = SOURCE_URLS["BCE"]
    html = get_text(url)

    soup = BeautifulSoup(html, "html.parser")

    observations = []

    month_names = {
        "jan": 1,
        "feb": 2,
        "mar": 3,
        "apr": 4,
        "may": 5,
        "jun": 6,
        "jul": 7,
        "aug": 8,
        "sep": 9,
        "oct": 10,
        "nov": 11,
        "dec": 12,
    }

    for row in soup.select("tr"):
        cells = [
            cell.get_text(" ", strip=True)
            for cell in row.find_all(["td", "th"])
        ]

        if len(cells) < 3:
            continue

        year_match = re.search(r"\b(20\d{2})\b", cells[0])

        if not year_match:
            continue

        year = int(year_match.group(1))

        date_cell = cells[1].lower()

        date_match = re.search(
            r"(\d{1,2})\s+([a-z]{3})",
            date_cell,
        )

        if not date_match:
            continue

        day = int(date_match.group(1))
        month_key = date_match.group(2)[:3]

        if month_key not in month_names:
            continue

        rate_text = cells[2]

        if not re.fullmatch(r"-?\d+(?:[.,]\d+)?", rate_text):
            continue

        observation_date = date(year, month_names[month_key], day)
        rate = parse_number(rate_text)

        observations.append(
            Observation(
                observation_date,
                rate,
                format_rate(rate),
            )
        )

    return RateHistory(
        code="BCE",
        observations=validate_observations("BCE", observations),
        source=url,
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


def fetch_boj() -> RateHistory:

    html = get_text(BOJ_INDEX_URL)
    soup = BeautifulSoup(html, "html.parser")

    pdf_urls = set()

    for link in soup.find_all("a", href=True):
        href = link["href"]

        if not href.lower().endswith(".pdf"):
            continue

        absolute_url = urljoin(BOJ_INDEX_URL, href)

        if not re.search(r"k\d{6}a\.pdf$", absolute_url):
            continue

        pdf_urls.add(absolute_url)

    if not pdf_urls:
        raise RateUpdateError(
            "BoJ : aucun communiqué PDF reconnu sur la page officielle."
        )

    dated_urls = []

    for pdf_url in pdf_urls:
        match = re.search(r"k(\d{6})a\.pdf$", pdf_url)

        if not match:
            continue

        try:
            pdf_date = datetime.strptime(
                match.group(1),
                "%y%m%d",
            ).date()
        except ValueError:
            continue

        dated_urls.append((pdf_date, pdf_url))

    dated_urls.sort(reverse=True)

    observations = []

    # On lit les communiqués les plus récents.
    for decision_date, pdf_url in dated_urls[:100]:

        try:
            pdf_content = get_bytes(pdf_url)
            text = extract_pdf_text(pdf_content)

        except Exception as exc:
            print(
                f"BoJ : PDF ignoré ({pdf_url}) : {exc}",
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
        observations=validate_observations("BOJ", observations),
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
# ============================================================

def fetch_bns() -> RateHistory:

    url = (
        "https://data.snb.ch/api/cube/snbgwdzid/"
        "data/csv/en?dimSel=D0(LZ)"
    )

    content = get_text(url)

    try:
        dialect = csv.Sniffer().sniff(
            content[:4096],
            delimiters=",;\t",
        )
    except csv.Error:
        dialect = csv.excel

    reader = csv.DictReader(
        io.StringIO(content),
        dialect=dialect,
    )

    observations = []

    for row in reader:

        normalized = {
            str(key).strip().lower(): value
            for key, value in row.items()
            if key is not None
        }

        raw_date = (
            normalized.get("date")
            or normalized.get("time")
            or normalized.get("day")
        )

        raw_rate = (
            normalized.get("lz")
            or normalized.get("value")
            or normalized.get("obs_value")
        )

        if not raw_date or not raw_rate:
            continue

        try:
            day = parse_date(
                raw_date,
                (
                    "%Y-%m-%d",
                    "%d.%m.%Y",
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
        code="BNS",
        observations=validate_observations("BNS", observations),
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


def fetch_all_rates() -> dict[str, RateHistory]:

    histories = {}

    for code in REQUIRED_CODES:

        print(f"Récupération du taux {code}...", flush=True)

        try:
            history = FETCHERS[code]()

            if history.code != code:
                raise RateUpdateError(
                    f"Code incorrect pour {code}."
                )

            histories[code] = history

            latest = history.observations[-1]

            print(
                f"  {code} : {latest.label} "
                f"(date source : {latest.observation_date})",
                flush=True,
            )

        except Exception as exc:
            raise RateUpdateError(
                f"Échec de récupération pour {code} : {exc}"
            ) from exc

    if set(histories) != set(REQUIRED_CODES):
        raise RateUpdateError(
            "Toutes les banques centrales n'ont pas été récupérées."
        )

    return histories


# ============================================================
# CONSTRUCTION DU JSON
# ============================================================

def build_json(histories: dict[str, RateHistory]) -> dict:

    rates = []

    for code in REQUIRED_CODES:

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
        histories = fetch_all_rates()

        payload = build_json(histories)

        write_json(payload)

        print()
        print("Mise à jour terminée.")
        print(f"Fichier : {OUTPUT_PATH}")

        return 0

    except Exception as exc:

        print()
        print("ERREUR : aucune mise à jour du JSON effectuée.")
        print(str(exc), file=sys.stderr)

        return 1


if __name__ == "__main__":
    raise SystemExit(main())
