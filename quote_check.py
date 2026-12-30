"""Offline arithmetic for the synthetic GPU quote exercise. Python 3.10+."""
import json
from pathlib import Path

CHECKS = ("width", "cable_space", "power", "connectors")


def quantity(value, minimum=0):
    if value is None:
        return None
    if type(value) is not int or value < minimum:
        raise ValueError("Expected an integer in the stated units or null")
    return value


def review(pc, quote):
    """Apply the same four documented checks and one dimension to both quotes."""
    if not pc.get("source") or not quote.get("source"):
        raise ValueError("Evidence references are required")
    limit = quantity(pc.get("usable_gpu_mm"), 1)
    length = quantity(quote.get("gpu_mm"), 1)
    slack = limit - length if None not in (limit, length) else None
    facts = quote.get("checks", {})
    if not isinstance(facts, dict) or set(facts) - set(CHECKS):
        raise ValueError("Unexpected check name")
    checks = {k: facts.get(k, "unknown") for k in CHECKS}
    if any(v not in ("pass", "fail", "unknown") for v in checks.values()):
        raise ValueError("Expected pass, fail or unknown")
    checks["length"] = "unknown" if slack is None or slack == 0 else (
        "pass" if slack > 0 else "fail")
    failed = [k for k, v in checks.items() if v == "fail"]
    missing = [k for k, v in checks.items() if v == "unknown"]
    subtotal = quantity(quote.get("price_minor"))
    delivery = quantity(quote.get("delivery_minor"))
    total = None if None in (subtotal, delivery) else subtotal + delivery
    if total is None:
        missing.append("total")
    return {
        "id": quote["id"],
        "verdict": "blocked" if failed else (
            "needs_evidence" if missing else "checks_passed"),
        "clearance_mm": slack, "quoted_total_minor": total,
        "failed": failed, "unknown": missing,
        "sources": [pc["source"], quote["source"]]
    }


def compare(data):
    ids = [row["id"] for row in data["quotes"]]
    if not ids or not all(isinstance(i, str) and i.strip() for i in ids) or len(set(ids)) != len(ids):
        raise ValueError("Expected unique, nonempty quote IDs")
    return {**{k: data[k] for k in ("example", "scope", "basis")},
            "results": [review(data["pc"], q) for q in data["quotes"]]}


if __name__ == "__main__":
    example = Path(__file__).parent / "examples" / "quotes.json"
    print(json.dumps(compare(json.loads(example.read_text(encoding="utf-8"))), indent=2))
