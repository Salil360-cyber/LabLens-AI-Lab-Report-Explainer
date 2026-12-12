# LabLens: user stories and acceptance criteria

**US-1 Load reports**
As a user, I want to load lab reports so that I can see them in one place.
- Given `all_reports.json`, when I upload it, then 15 reports appear with report ID, patient, age/sex, panel and overall result.
- A file that is not valid JSON shows a clear error.

**US-2 Check each value against the printed range**
As a user, I want each value marked so that I know which ones are outside range.
- Each test has value, unit, ref_low, ref_high. A value below ref_low → LOW; above ref_high → HIGH. A value equal to a limit is within range. A null limit means no limit on that side.

**US-3 Spot critical values**
As a user, I want dangerous values highlighted so that I act the same day.
- Demo critical limits (from `rules/lab_rules.json`): Hemoglobin < 7.0; Platelet count < 50,000; WBC count < 2,000 or > 30,000; Fasting glucose < 54 or > 400; Potassium < 2.8 or > 6.0; Sodium < 125 or > 155.
- A critical value is shown as CRITICAL_LOW / CRITICAL_HIGH (instead of LOW / HIGH) and counted in critical_count.

**US-4 Catch data problems**
As a user, I want to know when a value cannot be judged so that I don't trust a wrong reading.
- Missing value → `MISSING:<test>`. Unit different from the expected unit → `UNIT_MISMATCH:<test>`. Units are compared ignoring case and spaces (mg/dl = mg/dL).
- A value with a data issue is not marked LOW/HIGH.

**US-5 Read a culture report**
As a user, I want a culture report explained so that I understand what grew and what "R" means.
- organism null → "No growth". Otherwise show the organism and list antibiotics marked R (resistant).
- The app never says which antibiotic to take.

**US-6 Overall result**
Order matters:
1. Any critical value → **Urgent: contact doctor today**
2. Else any data issue → **Check report**
3. Else any LOW/HIGH value or a culture with growth → **Discuss with doctor**
4. Else → **All within range**

**US-7 Plain-language explanation (AI)**
As a user, I want the result explained simply, in my language, so that I understand it without searching online.
- Gemini receives only the code's results (panel, test names, values, ranges, LOW/HIGH/CRITICAL, data issues, culture organism and resistant list) — never the patient's name.
- It writes 3–6 short sentences in English, Hindi or Marathi (user picks), plus 3 questions to ask the doctor.
- It never names a disease as a diagnosis, never suggests a medicine, dose, antibiotic or diet, and always ends with: "Please talk to your doctor about this report."
- For "Urgent", the first sentence says to contact a doctor today.

**US-8 Export**
- Export CSV with: report_id, overall, abnormal_tests (e.g. `Hemoglobin:LOW;Potassium:CRITICAL_HIGH`), critical_count, data_issues, organism ("No growth" or the organism, empty for non-culture reports), resistant_antibiotics.
