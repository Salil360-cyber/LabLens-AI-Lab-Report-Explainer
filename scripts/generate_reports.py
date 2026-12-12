"""Creates 15 synthetic LabLens reports, readable text versions and the answer key.
All patients and the lab are fictional. Reference ranges are typical adult values for a demo only."""
import csv, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "answer_key"))
from reference_rules import check

def T(test, value, unit, lo, hi):
    return {"test": test, "value": value, "unit": unit, "ref_low": lo, "ref_high": hi}

def cbc(sex, hb=13.8, wbc=7200, plt=245000, rbc=None, neu=62, lym=30):
    if rbc is None: rbc = 5.0 if sex == "M" else 4.3
    hb_r = (13.0, 17.0) if sex == "M" else (12.0, 15.5)
    rbc_r = (4.5, 5.5) if sex == "M" else (3.8, 4.8)
    return [T("Hemoglobin", hb, "g/dL", *hb_r), T("RBC count", rbc, "million/cumm", *rbc_r),
            T("WBC count", wbc, "/cumm", 4000, 11000), T("Platelet count", plt, "/cumm", 150000, 410000),
            T("Neutrophils", neu, "%", 40, 80), T("Lymphocytes", lym, "%", 20, 40)]

def sugar(fbs=92, a1c=5.3, unit="mg/dL", lo=70, hi=100):
    return [T("Fasting glucose", fbs, unit, lo, hi), T("HbA1c", a1c, "%", 4.0, 5.6)]

def lipid(tc=178, ldl=96, hdl=48, tg=120):
    return [T("Total cholesterol", tc, "mg/dL", None, 200), T("LDL cholesterol", ldl, "mg/dL", None, 100),
            T("HDL cholesterol", hdl, "mg/dL", 40, None), T("Triglycerides", tg, "mg/dL", None, 150)]

def kft(sex, cr=0.9, urea=26, na=139, k=4.2, cr_unit="mg/dL"):
    cr_r = (0.7, 1.3) if sex == "M" else (0.6, 1.1)
    return [T("Creatinine", cr, cr_unit, *cr_r), T("Urea", urea, "mg/dL", 15, 40),
            T("Sodium", na, "mmol/L", 135, 145), T("Potassium", k, "mmol/L", 3.5, 5.1)]

def lft(bil=0.8, alt=28, ast=24):
    return [T("Total bilirubin", bil, "mg/dL", 0.3, 1.2), T("SGPT (ALT)", alt, "U/L", None, 45), T("SGOT (AST)", ast, "U/L", None, 40)]

def rep(rid, name, age, sex, panel, tests=None, culture=None, date="2026-12-05"):
    r = {"report_id": rid, "lab": "Arogya Diagnostics (fictional)", "patient_name": name, "age": age, "sex": sex,
         "collected_on": date, "panel": panel, "tests": tests or []}
    if culture is not None: r["culture"] = culture
    return r

reports = [
    rep("R01", "Priya Bhoyar", 29, "F", "Complete Blood Count (CBC)", cbc("F")),
    rep("R02", "Snehal Raut", 34, "F", "Complete Blood Count (CBC)", cbc("F", hb=10.8)),
    rep("R03", "Mahesh Chaudhari", 52, "M", "Diabetes profile", sugar(fbs=142, a1c=7.4)),
    rep("R04", "Arun Nimje", 47, "M", "Lipid profile", lipid(tc=238, ldl=162, hdl=35, tg=210)),
    rep("R05", "Shankar Dongre", 66, "M", "Kidney function test (KFT)", kft("M", cr=2.1, urea=68, k=6.4)),
    rep("R06", "Komal Shende", 23, "F", "Complete Blood Count (CBC)", cbc("F", hb=12.4, wbc=3400, plt=38000)),
    rep("R07", "Rekha Turkar", 41, "F", "Thyroid profile", [T("TSH", 8.9, "uIU/mL", 0.4, 4.5)]),
    rep("R08", "Nitin Hedau", 38, "M", "Liver function test (LFT)", lft(bil=1.2, alt=45, ast=31)),
    rep("R09", "Sanjay Patle", 55, "M", "Diabetes profile", sugar(fbs=7.8, a1c=6.9, unit="mmol/L", lo=3.9, hi=5.6)),
    rep("R10", "Ashwini Kawale", 31, "F", "Complete Blood Count (CBC)", [t if t["test"] != "WBC count" else {**t, "value": None} for t in cbc("F")]),
    rep("R11", "Manisha Wanjari", 36, "F", "Urine culture & sensitivity", culture={
        "specimen": "Urine (midstream)", "organism": "Escherichia coli", "colony_count": ">100000 CFU/mL",
        "sensitivity": [{"antibiotic": a, "result": r} for a, r in [("Ampicillin", "R"), ("Ciprofloxacin", "R"), ("Cotrimoxazole", "R"),
                        ("Nitrofurantoin", "S"), ("Fosfomycin", "S"), ("Amikacin", "S"), ("Ceftriaxone", "I")]]}),
    rep("R12", "Deepak Lilhare", 44, "M", "Urine culture & sensitivity", culture={
        "specimen": "Urine (midstream)", "organism": None, "colony_count": "No growth after 48 hours of incubation", "sensitivity": []}),
    rep("R13", "Vandana Gajbhiye", 58, "F", "Kidney function test (KFT)", kft("F", cr=1.1, cr_unit="mg/dl")),
    rep("R14", "Bhaskar Shahare", 61, "M", "Complete Blood Count (CBC)", [t if t["test"] != "Platelet count" else {**t, "value": None} for t in cbc("M", hb=6.4, rbc=2.6)]),
    rep("R15", "Yogesh Sonwane", 45, "M", "Lipid + diabetes profile", lipid(hdl=40, tg=150) + sugar(fbs=100, a1c=5.6)),
]

def readable(r):
    out = [f"{r['lab']}  |  Report {r['report_id']}", "ALL DATA IS FICTIONAL - FOR A PORTFOLIO DEMO", "",
           f"Patient: {r['patient_name']}   Age/Sex: {r['age']}/{r['sex']}   Collected: {r['collected_on']}", f"Panel: {r['panel']}", ""]
    if r["tests"]:
        out.append(f"{'Test':<20}{'Result':>10}  {'Unit':<14}Reference range")
        for t in r["tests"]:
            lo = "" if t["ref_low"] is None else t["ref_low"]; hi = "" if t["ref_high"] is None else t["ref_high"]
            rng = f"{lo} - {hi}" if lo != "" and hi != "" else (f"< {hi}" if hi != "" else f"> {lo}")
            val = "(not reported)" if t["value"] is None else t["value"]
            out.append(f"{t['test']:<20}{str(val):>10}  {t['unit']:<14}{rng}")
    c = r.get("culture")
    if c:
        out += [f"Specimen: {c['specimen']}", f"Organism: {c['organism'] or 'No growth'}", f"Colony count: {c['colony_count']}"]
        if c["sensitivity"]:
            out.append("Antibiotic sensitivity (S = sensitive, I = intermediate, R = resistant):")
            out += [f"  {a['antibiotic']:<16}{a['result']}" for a in c["sensitivity"]]
    return "\n".join(out) + "\n"

rows = []
for r in reports:
    json.dump(r, open(os.path.join(ROOT, "data/reports", r["report_id"] + ".json"), "w", encoding="utf-8"), indent=2)
    open(os.path.join(ROOT, "data/readable", r["report_id"] + ".txt"), "w", encoding="utf-8").write(readable(r))
    rows.append(check(r))
json.dump(reports, open(os.path.join(ROOT, "data/all_reports.json"), "w", encoding="utf-8"), indent=2)
with open(os.path.join(ROOT, "answer_key/answer_key.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
for x in rows:
    print(x["report_id"], x["overall"].ljust(29), x["abnormal_tests"], "|crit", x["critical_count"], "|", x["data_issues"], "|", x["organism"], x["resistant_antibiotics"])
