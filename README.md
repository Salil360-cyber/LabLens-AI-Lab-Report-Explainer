# LabLens — AI Lab Report Explainer

**Code checks every value. AI only explains it.** LabLens reads a lab report, compares each value with the range the lab printed, flags critical values, missing values and wrong units, reads urine culture reports, and then explains the result in simple **English, Hindi or Marathi**.

> **Demo with fictional data only. Not medical advice.** Arogya Diagnostics and every patient in this project are made up. Never upload real reports.

![LabLens home page](docs/screenshots/01_home.jpg)

> **How this was built:** with AI assistance. AI tools (such as Claude, ChatGPT or Gemini) helped with the code, formulas, data and documentation. Author: Salil Gokhale.

## The problem

Lab reports are full of numbers, units and medical words. Many people can't tell which values are outside range, which ones need a doctor today and which can wait. They search online and panic, or they miss something that needed attention. A culture report with "R" against three antibiotics means little to most families.

## What it does

Each report gets one overall result, decided by code:

| Overall result | When |
| --- | --- |
| **Urgent: contact doctor today** | A value crosses a critical limit (e.g. Potassium above 6.0, Platelets below 50,000) |
| **Check report** | A value is missing or reported in an unexpected unit, so it can't be judged safely |
| **Discuss with doctor** | Values outside the lab's printed range, or a culture that shows growth |
| **All within range** | Everything inside the range, or a culture with no growth |

![Report detail for R05](docs/screenshots/02_report_R05.jpg)

### Features

| Feature | How it works |
| --- | --- |
| Rule engine | `src/rules.ts` compares each value with the report's own range; a value equal to a limit counts as normal; units compared ignoring case and spaces |
| Plain-language explanation | Gemini gets only the rule results (never the patient's name) and writes a short explanation plus 3 questions for the doctor, in English, Hindi or Marathi |
| Photo scan | Gemini reads the test rows from a photo of a printed report; the user checks and edits every row before any rule runs; the photo is not saved |
| "What is this test?" | A fixed library of 21 tests (`src/testInfo.ts`) in three languages, each with a MedlinePlus link — written once, not generated on the fly |
| General lifestyle tips | Fixed tips for 7 non-critical results, based on the ICMR-NIN Dietary Guidelines (2024); blocked for critical values, kidney/salt results, pregnancy, regular medicines, organ disease or age under 18 |
| Which tests might help? | Symptoms in English, Hinglish, Hindi or Marathi; emergency signs are checked by code first; AI may only pick from the 21 known tests, and code drops anything else |
| Hinglish support | A code dictionary turns common Hinglish words ("baar baar peshab", "pairon mein sujan") into English before the AI call, and shows "We understood: …" |
| Doctor visit sheet | One-page printable summary of out-of-range values and questions; copy as text for WhatsApp |
| Listen | Reads explanations aloud with the browser's free speech engine (Marathi falls back to a Hindi voice if the device has none) |
| Summary | Counts by result, tests most often out of range, and the list of urgent reports |

![Summary screen](docs/screenshots/04_summary.jpg)

## Safe by design

- **Code decides, AI explains.** Every status, range comparison, unit check and urgency level comes from TypeScript rules that can be tested. Gemini never decides a result.
- **No diagnosis or medicine advice.** The AI is instructed never to name a disease the person has or suggest any medicine, dose, antibiotic or diet, and every explanation ends with "Please talk to your doctor about this report."
- **Emergency first.** Red-flag symptoms (chest pain, breathing trouble, fainting, seizures, vomiting blood, stroke signs, self-harm) show a 108/112 card before any AI call. Self-harm phrases also show **Tele-MANAS 14416**.
- **Privacy.** Patient names are never sent to the AI; scanned photos are not stored; the API key stays on the server.

![Emergency check](docs/screenshots/05_emergency_check.jpg)

## How it was tested

| Test | Result |
| --- | --- |
| 15 fictional reports vs a hand-checked answer key (`npm run check:answers`) | **15 of 15 correct** |
| Emergency filter on 17 phrases, incl. Hinglish (`npm run check:safety`) | **17 of 17 pass** — 11 emergencies caught, 0 false alarms on 6 normal phrases |
| In-app System check (rule edge cases, Hinglish conversion, emergency phrases) | All passing |

The test reports include traps where a careless rule fails: values exactly on a limit (bilirubin 1.2 with a limit of 1.2), one-sided ranges ("< 200"), "mg/dl" vs "mg/dL", glucose reported in mmol/L, a missing value, and a report with both a critical value and a missing value.

### Issues found and fixed during testing

| Issue | Fix |
| --- | --- |
| Emergency check caught English and Devanagari but missed Hinglish: "mujhe marna hai", "jeene ka mann nahi", "saans lene mein dikkat", "fits aaye" | Added Hinglish phrases for breathing, self-harm, seizures, fainting, stroke and bleeding; added them to the automated checks |
| The "sample report" button loaded a different, made-up set of reports with the same IDs (only 1 of 15 matched the answer key) | Replaced it with the exact tested data set |
| Home page sample card showed tests that are not in report R05 | Changed it to R05's real values (Potassium 6.4, Creatinine 2.1, Urea 68) |
| A fresh `npm install` failed on a dependency version conflict | Fixed the esbuild version in `package.json` |
| After the first redesign the landing page was missing and the theme looked generic | Added the Home screen, navigation link and a navy/teal lab design with images I generated |

## Run it locally

Requires Node.js 20+ and a free Gemini API key (only the AI features need it; rules, summary and emergency checks work without it).

```bash
npm install
cp .env.example .env.local      # then put your GEMINI_API_KEY in .env.local
npm run dev                     # opens on http://localhost:3000
```

Checks (Python 3 needed for the answer-key compare):

```bash
npm run check:answers   # runs src/rules.ts on data/all_reports.json and compares with answer_key/
npm run check:safety    # emergency-filter checks
```

## Project files

| Path | What it is |
| --- | --- |
| `src/rules.ts` | Rule engine and CSV export |
| `src/symptomSafety.ts`, `src/hinglishSymptoms.ts` | Emergency check, test filter, Hinglish dictionary |
| `src/testInfo.ts`, `src/tipsLibrary.ts` | Fixed test guides and lifestyle tips with their safety gate |
| `server.ts` | Express server; Gemini calls for explanation, photo scan and test suggestions |
| `data/` | 15 fictional reports (JSON + printed-report text) |
| `answer_key/`, `scripts/` | Expected results, the script that produced them, and the checkers |
| `rules/lab_rules.json` | Expected units, demo critical limits and result order |
| `docs/` | Problem statement, user stories with acceptance criteria, and the build prompts |

## How it was built

I wrote the problem statement and user stories, prepared the fictional test set and answer key with AI help (Claude), and built the app phase by phase in **Google AI Studio** with AI-assisted coding (React, TypeScript, Express, Gemini API). After every phase I tested it against the answer key and the safety phrases, and logged and fixed what failed. Background: B.Sc. Microbiology — culture and sensitivity reports are part of what I studied.

**Limitations:** demo critical limits are for this project only, not clinical values; photo reading can make mistakes (that is why every row is checked by the user); Marathi text-to-speech depends on the device.

---
Salil Gokhale · [LinkedIn](https://www.linkedin.com/in/salil-gokhale-analytics) · [GitHub](https://github.com/Salil360-cyber)
