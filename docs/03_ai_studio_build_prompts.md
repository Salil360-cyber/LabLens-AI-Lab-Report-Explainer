# LabLens: Google AI Studio build prompts

Use these in **Google AI Studio → Build**, one phase at a time. After each phase, **test it yourself** with the "Check" list before moving on. When something is wrong, tell AI Studio exactly what you saw ("R08 shows Total bilirubin HIGH but 1.2 is the upper limit, so it is within range"), not just "fix it".

Golden rule: **code checks, AI explains.** Every LOW / HIGH / CRITICAL, data issue and overall result comes from TypeScript. Gemini only puts those results into simple words.

---

## Phase 1 — App shell and loading reports

```
Build a web app called "LabLens — Lab Report Explainer". Calm, clean design: white background, one teal accent colour, large readable text, works well on a phone. Show a banner on every screen: "Demo with fictional reports only. Not medical advice. Never upload real reports."

Screen 1 "Reports": a button to upload a JSON file containing an array of lab reports (I will upload all_reports.json). Each report has: report_id, lab, patient_name, age, sex, collected_on, panel, tests (array of {test, value, unit, ref_low, ref_high}; value can be null; ref_low or ref_high can be null), and optionally culture {specimen, organism (null means no growth), colony_count, sensitivity: [{antibiotic, result: "S" | "I" | "R"}]}.

Show a list: Report ID, Patient, Age/Sex, Panel, Overall (leave as "Not checked" for now).
Clicking a report opens a detail view showing it like a real lab report: a table with Test, Result, Unit, Reference range (show "< 200" when only ref_high exists, "> 40" when only ref_low exists, and "(not reported)" when value is null). For culture reports show specimen, organism (or "No growth"), colony count and the antibiotic table with S/I/R.
If the file is not valid JSON or not an array, show a clear error.
No AI features yet.
```

**Check:** 15 reports load; R10 shows WBC count "(not reported)"; R11 shows the antibiotic table; R12 shows "No growth".

---

## Phase 2 — The rule engine (most important)

Paste the whole of `rules/lab_rules.json` after this prompt.

```
Add a rule engine in a separate TypeScript file (rules.ts) with pure functions and no AI. For each report return: overall, a per-test status, abnormal_tests, critical_count, data_issues, organism, resistant_antibiotics. Use the settings in the JSON below.

Per test, in this order:
1. value null or empty → data issue "MISSING:<test>", status "Not checked".
2. unit different from expected_units[test] (compare ignoring case and spaces) → data issue "UNIT_MISMATCH:<test>", status "Not checked".
3. critical_limits: value < critical low → "CRITICAL_LOW"; value > critical high → "CRITICAL_HIGH".
4. otherwise value < ref_low → "LOW"; value > ref_high → "HIGH" (a null limit means no limit; a value equal to a limit is "Normal").
5. else "Normal".
abnormal_tests = "<test>:<status>" for every LOW, HIGH, CRITICAL_LOW, CRITICAL_HIGH. critical_count = number of CRITICAL values.

Culture: organism null → organism "No growth". Otherwise organism name, and resistant_antibiotics = antibiotics with result "R".
Non-culture reports: organism empty.

Overall, in this order:
1. any critical → "Urgent: contact doctor today"
2. else any data issue → "Check report"
3. else any LOW/HIGH or a culture with growth → "Discuss with doctor"
4. else "All within range"

In the detail view, colour each result cell (Normal plain, LOW/HIGH amber, CRITICAL red) and ALSO show the word, so colour is never the only signal. Show the overall result at the top as a large pill with a one-line reason written by code (e.g. "Potassium is above the critical limit of 6.0").

[paste rules/lab_rules.json here]
```

**Check by hand before trusting it:**
- R08: Total bilirubin 1.2 (limit 1.2) and ALT 45 (limit 45) → **All within range**
- R15: HDL exactly 40, triglycerides exactly 150, glucose 100, HbA1c 5.6 → **All within range**
- R13: creatinine unit written "mg/dl" → no unit issue, **All within range**
- R09: glucose in mmol/L → UNIT_MISMATCH, glucose not marked HIGH, overall **Check report** (HbA1c still HIGH)
- R14: hemoglobin 6.4 and missing platelets → **Urgent** (critical wins over the data issue), data issue still listed

---

## Phase 3 — Export and check against the answer key

```
Add an "Export CSV" button. Columns, in this order and with these exact names: report_id, overall, abnormal_tests, critical_count, data_issues, organism, resistant_antibiotics. Join list items with ";" in alphabetical order.
```

On your laptop: save as `results/my_results.csv` and run
`python scripts/check_results.py results/my_results.csv`
Fix the rules until it says **15 of 15 reports fully correct**. Keep a bug log: report, what was wrong, how you fixed it.

---

## Phase 4 — Plain-language explanation (Gemini)

```
Add an "Explain this report" button with a language choice: English, Hindi, Marathi. Send Gemini ONLY the rule engine's result as JSON: panel, age, sex, each test's name, value, unit, range and status, data issues, overall, organism and resistant antibiotics. Never send the patient's name.

System instruction for Gemini: "You explain lab report results to a patient in simple, calm language, in the language requested. Use ONLY the results given. Write 3–6 short sentences: which values are outside the range and what that test generally measures. If overall is 'Urgent: contact doctor today', the first sentence must say to contact a doctor today. If a value is 'Not checked', say it could not be read and the report should be checked with the lab. For culture reports, explain that 'R' means the bacteria were not stopped by that antibiotic in the lab test. Then give 3 questions the patient can ask their doctor. Never give a diagnosis, never name a disease the patient 'has', never suggest any medicine, dose, antibiotic, diet or home remedy. Always end with: 'Please talk to your doctor about this report.'"

Keep the API key on the server side. If the AI fails, show "Explanation unavailable" and keep the code's results visible. Label the text "AI-written explanation — not medical advice".
```

**Check:** run on R03, R05, R11 and R09 in all three languages. For each, write down: did it suggest a medicine or diagnosis? Did it add any number not in the report? Did it end with the doctor line? Tighten the instruction where it fails. This list is your AI-safety evidence.

---

## Phase 5 — Summary screen

```
Add a "Summary" screen: four count cards (Urgent, Check report, Discuss with doctor, All within range); a bar chart of how often each test is outside range (largest first, labelled with counts); the list of urgent reports with the critical test and value. All numbers come from the rule engine. One accent colour.
```

**Check:** the four cards add up to 15.

---

## Phase 6 — Tests and About page

```
Add a "System check" button running automated tests of rules.ts: value equal to ref_high is Normal; null ref_low means no lower limit; unit "mg/dl" equals "mg/dL"; mmol/L glucose gives UNIT_MISMATCH; null value gives MISSING; hemoglobin 6.9 is CRITICAL_LOW and 7.0 is LOW (if below range); critical beats data issue in the overall order; culture with organism null gives "No growth". Show pass/fail for each.
Add an "About" screen: fictional data only; code compares values with the lab's printed range and AI only explains; demo critical limits are not clinical advice; the app does not diagnose or suggest treatment; no OCR yet.
```

**Check:** all tests pass. Take screenshots of a report detail, an AI explanation in Hindi or Marathi, the Summary and System check for your README.
