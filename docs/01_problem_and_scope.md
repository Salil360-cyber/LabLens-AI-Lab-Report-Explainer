# LabLens: problem statement and scope

## Problem

People get lab reports (blood count, sugar, cholesterol, kidney, liver, thyroid, culture tests) full of numbers, units and medical words. Many cannot tell which values are outside the normal range, which ones need a doctor today, and which can wait for the next visit. They search online, get scared by the worst-case answer, or ignore a value that needed attention. A urine culture report with "R" against three antibiotics means nothing to most families.

## Who uses it

| User | What they need |
| --- | --- |
| Patient or family member (main user) | Which values are outside range, how urgent it is, and what to ask the doctor |
| Small clinic or lab front desk (secondary) | A simple, consistent explanation sheet to hand over with the report |

## Goal

LabLens reads a lab report and gives one overall result, with reasons, in plain language:

| Overall result | Meaning |
| --- | --- |
| Urgent: contact doctor today | At least one value crosses a critical limit |
| Check report | A value is missing or reported in an unexpected unit, so it cannot be judged safely |
| Discuss with doctor | Some values are above or below the lab's printed range, or a culture shows growth |
| All within range | Every value is inside the printed range (or a culture shows no growth) |

## In scope (version 1)

- 15 synthetic reports (JSON) from a fictional lab: CBC, diabetes, lipid, kidney, liver, thyroid, urine culture & sensitivity
- Code (never AI) compares each value with the range printed on the report, applies demo critical limits, checks units and missing values, and lists resistant antibiotics in culture reports
- AI (Gemini) explains the code's results in simple English, Hindi or Marathi and suggests questions to ask the doctor
- Strong guardrails: no diagnosis, no medicine or dose advice, no antibiotic choice, always "talk to your doctor"
- CSV export checked against an answer key

## Out of scope

- Real patient reports of any kind (never upload them)
- Reading scanned PDFs or photos (OCR) — possible version 2
- Diagnosis, treatment, medicine or diet advice
- Replacing a doctor or a lab's own interpretation

## Why the rules come from code, not AI

The lab's printed range is the reference; the code compares numbers exactly the same way every time and can be tested. Gemini only puts the code's result into words, so it cannot invent a value, a range or a diagnosis.

## Success measures

| Measure | Target |
| --- | --- |
| Reports matching the answer key | 15 of 15 |
| AI explanations that add a diagnosis, medicine, dose or a value not in the results | 0 (checked by hand) |
| Every explanation ends with a "talk to your doctor" line | 100% |
