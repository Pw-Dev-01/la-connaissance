"""Variations des taux, à placer à côté du script de mise à jour."""
import math

EMPTY = {"previousRate": None, "changeBp": None, "changePct": None}


def _variation(current: float, previous: float) -> dict:
    diff = current - previous
    return {
        "previousRate": round(previous, 4),
        "changeBp": round(diff * 100, 1),
        "changePct": round(diff / abs(previous) * 100, 2) if abs(previous) > 1e-9 else None,
    }


def day_variation(observations: list) -> dict:
    """Obligations : dernière observation contre la précédente."""
    latest, prev = observations[-1], observations[-2]
    if not prev.known:
        return {**EMPTY, "previousDate": None}
    previous_date = None if prev.synthetic else prev.observation_date.strftime("%d/%m/%Y")
    return {**_variation(latest.value, prev.value), "previousDate": previous_date}


def policy_variation(observations: list) -> dict:
    """Banques centrales : taux actuel contre le taux précédent différent."""
    current = observations[-1].value
    for item in reversed(observations[:-1]):
        if not math.isclose(item.value, current, abs_tol=1e-7):
            return _variation(current, item.value)
    return dict(EMPTY)
