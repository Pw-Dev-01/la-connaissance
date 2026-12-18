from __future__ import annotations

import json
import math
from datetime import datetime, timezone
from pathlib import Path

OUTPUT_PATH = Path("api/central-bank-rates.json")

REQUIRED_CODES = ("FED", "BCE", "BOE", "BOJ", "BOC", "BNS")

DEFAULTS = {
    "FED": ("Réserve fédérale", "États-Unis", "FOMC"),
    "BCE": ("Banque centrale européenne", "Zone euro", "BCE (dépôt)"),
    "BOE": ("Banque d'Angleterre", "Royaume-Uni", "BoE"),
    "BOJ": ("Banque du Japon", "Japon", "BoJ"),
    "BOC": ("Banque du Canada", "Canada", "BoC"),
    "BNS": ("Banque nationale suisse", "Suisse", "BNS"),
}


def parse_rate_percent(rate_label: str) -> float:
    cleaned = rate_label.replace("%", "").replace(",", ".").strip()
    value = float(cleaned)
    if not math.isfinite(value):
        raise ValueError(f"Taux invalide: {rate_label}")
    return value


def load_existing(path: Path) -> dict[str, dict]:
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf-8"))
    rates = data.get("rates", [])
    return {item["code"]: item for item in rates if isinstance(item, dict) and "code" in item}


def fetch_latest_rates() -> dict[str, tuple[str, str]]:
    """
    Retourne {code: (rateLabel, decisionDate_dd_mm_yyyy)}.
    Remplace ce bloc par ton appel HTTP vers ta source macroéconomique.
    """
    return {
        "FED": ("4.25%", "09/12/2026"),
        "BCE": ("2.75%", "17/12/2026"),
        "BOE": ("4.00%", "17/12/2026"),
        "BOJ": ("1.50%", "18/12/2026"),
        "BOC": ("2.75%", "09/12/2026"),
        "BNS": ("0.00%", "10/12/2026"),
    }


def main() -> None:
    existing = load_existing(OUTPUT_PATH)
    incoming = fetch_latest_rates()

    missing = [code for code in REQUIRED_CODES if code not in incoming]
    if missing:
        raise RuntimeError(f"Codes manquants dans la source: {', '.join(missing)}")

    updated_rates = []
    for code in REQUIRED_CODES:
        bank_name, zone, source = DEFAULTS[code]
        new_label, new_date = incoming[code]
        new_rate = parse_rate_percent(new_label)

        prev = existing.get(code)
        if prev and prev.get("rateLabel"):
            prev_rate = parse_rate_percent(str(prev["rateLabel"]))
            diff = round(new_rate - prev_rate, 4)
            if diff == 0.0:
                last_change = float(prev.get("lastChangePctPoints", 0.0))
                decision_date = str(prev.get("lastDecisionDate") or new_date)
            else:
                last_change = diff
                decision_date = new_date
        else:
            last_change = 0.0
            decision_date = new_date

        updated_rates.append(
            {
                "code": code,
                "bankName": bank_name,
                "zone": zone,
                "rateLabel": f"{new_rate:.2f}%",
                "lastChangePctPoints": last_change,
                "lastDecisionDate": decision_date,
                "source": source,
            }
        )

    payload = {
        "updatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "rates": updated_rates,
    }

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()