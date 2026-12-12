"""LabLens reference rule engine — used only to create answer_key.csv.
Build your own app first, then compare with scripts/check_results.py."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RULES = json.load(open(os.path.join(ROOT, "rules/lab_rules.json"), encoding="utf-8"))

def u(s):
    return "".join((s or "").split()).lower()

def check(rep):
    abnormal, critical, issues, resistant = [], [], [], []
    for t in rep.get("tests", []):
        name, val = t["test"], t["value"]
        if val is None or val == "":
            issues.append(f"MISSING:{name}"); continue
        if u(t["unit"]) != u(RULES["expected_units"][name]):
            issues.append(f"UNIT_MISMATCH:{name}"); continue
        lo, hi = t["ref_low"], t["ref_high"]
        cl = RULES["critical_limits"].get(name, {})
        if cl.get("low") is not None and val < cl["low"]:
            abnormal.append(f"{name}:CRITICAL_LOW"); critical.append(name)
        elif cl.get("high") is not None and val > cl["high"]:
            abnormal.append(f"{name}:CRITICAL_HIGH"); critical.append(name)
        elif lo is not None and val < lo:
            abnormal.append(f"{name}:LOW")
        elif hi is not None and val > hi:
            abnormal.append(f"{name}:HIGH")
    cult = rep.get("culture")
    organism = ""
    if cult:
        organism = cult["organism"] or "No growth"
        if cult["organism"]:
            resistant = [a["antibiotic"] for a in cult["sensitivity"] if a["result"] == "R"]
    if critical:
        overall = "Urgent: contact doctor today"
    elif issues:
        overall = "Check report"
    elif abnormal or (cult and cult["organism"]):
        overall = "Discuss with doctor"
    else:
        overall = "All within range"
    return {"report_id": rep["report_id"], "overall": overall,
            "abnormal_tests": ";".join(sorted(abnormal)), "critical_count": len(critical),
            "data_issues": ";".join(sorted(issues)), "organism": organism,
            "resistant_antibiotics": ";".join(sorted(resistant))}
