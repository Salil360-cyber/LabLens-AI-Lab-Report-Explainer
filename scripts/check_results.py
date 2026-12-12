"""Compare your LabLens app's export with the answer key.

Usage:  python scripts/check_results.py results/my_results.csv

Your CSV needs these columns (same names):
report_id, overall, abnormal_tests, critical_count, data_issues, organism, resistant_antibiotics
List columns use ";" between items (order does not matter), e.g.
abnormal_tests = Hemoglobin:LOW;Potassium:CRITICAL_HIGH
"""
import csv, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = os.path.join(ROOT, "answer_key", "answer_key.csv")

def load(p):
    with open(p, newline="", encoding="utf-8-sig") as f:
        return {r["report_id"].strip(): r for r in csv.DictReader(f)}

def items(s):
    return {x.strip().lower() for x in (s or "").split(";") if x.strip()}

if len(sys.argv) != 2:
    sys.exit(__doc__)
key, mine = load(KEY), load(sys.argv[1])
good, problems = 0, []
for rid, k in key.items():
    m = mine.get(rid)
    if not m:
        problems.append(f"{rid}: missing from your file"); continue
    bad = []
    if m["overall"].strip().lower() != k["overall"].lower():
        bad.append(f"overall '{m['overall']}' (expected '{k['overall']}')")
    for col in ["abnormal_tests", "data_issues", "resistant_antibiotics"]:
        a, b = items(m.get(col)), items(k[col])
        if a != b:
            bad.append(f"{col} missing {sorted(b - a)} extra {sorted(a - b)}")
    if str(m.get("critical_count", "")).strip() != k["critical_count"]:
        bad.append(f"critical_count {m.get('critical_count')!r} (expected {k['critical_count']})")
    if (m.get("organism") or "").strip().lower() != k["organism"].lower():
        bad.append(f"organism {m.get('organism')!r} (expected {k['organism']!r})")
    if bad: problems.append(f"{rid}: " + "; ".join(bad))
    else: good += 1
print(f"{good} of {len(key)} reports fully correct")
for p in problems: print(" -", p)
if not problems: print("All reports match the answer key.")
