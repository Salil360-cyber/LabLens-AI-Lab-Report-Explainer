import 'dotenv/config';
import express from 'express';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_LANGUAGES = new Set(['English', 'Hindi', 'Marathi']);
const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png']);

const ALLOWED_TEST_NAMES = [
  'Hemoglobin',
  'RBC count',
  'WBC count',
  'Platelet count',
  'Neutrophils',
  'Lymphocytes',
  'Fasting glucose',
  'HbA1c',
  'Total cholesterol',
  'LDL cholesterol',
  'HDL cholesterol',
  'Triglycerides',
  'Creatinine',
  'Urea',
  'Sodium',
  'Potassium',
  'Total bilirubin',
  'SGPT (ALT)',
  'SGOT (AST)',
  'TSH',
  'Urine culture & sensitivity',
] as const;

const ALLOWED_TEST_NAME_SET = new Set<string>(ALLOWED_TEST_NAMES);

const SUGGEST_TESTS_SYSTEM_INSTRUCTION = `From this fixed list only — ${ALLOWED_TEST_NAMES.join(', ')} — pick up to 4 tests a doctor might consider for these symptoms. For each, say in one simple line why a doctor might order it and what it can show. Do not name any disease the person has, do not say how likely anything is, do not suggest medicines. Reply as JSON: {tests: [{name, why, what_it_shows}]}. Keep each test's "name" field as the exact English name from the fixed list above, and write "why" and "what_it_shows" in the same language the user used (English, Hindi, or Marathi).`;

const SUGGEST_TESTS_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    tests: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          why: { type: Type.STRING },
          what_it_shows: { type: Type.STRING },
        },
        required: ['name', 'why', 'what_it_shows'],
      },
    },
  },
  required: ['tests'],
};

const SYSTEM_INSTRUCTION =
  "You explain lab report results to a patient in simple, calm language, in the language requested. Use ONLY the results given. Write 3–6 short sentences: which values are outside the range and what that test generally measures. If overall is 'Urgent: contact doctor today', the first sentence must say to contact a doctor today. If a value is 'Not checked', say it could not be read and the report should be checked with the lab. For culture reports, explain that 'R' means the bacteria were not stopped by that antibiotic in the lab test. Then give 3 questions the patient can ask their doctor. Never give a diagnosis, never name a disease the patient 'has', never suggest any medicine, dose, antibiotic, diet or home remedy. Always end with: 'Please talk to your doctor about this report.'";

const SCAN_SYSTEM_INSTRUCTION = `You extract structured test rows from a photo of a printed medical laboratory report.

STRICT PRIVACY RULES:
- NEVER extract, output, or mention the patient's name, phone number, address, email, date of birth, or any patient/lab ID.

EXTRACTION RULES:
1. First check whether the photo is a readable printed lab report. If the image is blurry, cut off so values cannot be read, or not a lab report at all, set is_readable_lab_report to false and give a short, helpful unreadable_reason asking for a clearer photo of a printed lab report.
2. Extract ONLY:
   - panel: the panel or report section title (e.g. "Complete Blood Count", "Lipid Profile", "Renal Function Test", "Urine Culture"), or null if unclear.
   - tests: an array of { test, value, unit, ref_low, ref_high }.
   - culture: ONLY if this is a microbiology/culture report, return { specimen, organism, colony_count, sensitivity: [{ antibiotic, result }] } where organism is null for "No growth" and result is "S", "I", or "R". If not a culture report, set culture to null.
3. Map printed test names to these standard names whenever they refer to the same test:
   - "Hemoglobin" (e.g. Hb, Haemoglobin, Hgb)
   - "WBC count" (e.g. WBC, Total WBC, TLC, Total Leucocyte Count, White Blood Cells)
   - "Platelet count" (e.g. Platelets, PLT)
   - "RBC count" (e.g. RBC, Total RBC, Red Blood Cells)
   - "Neutrophils" (e.g. Polymorphs)
   - "Lymphocytes"
   - "Fasting glucose" (e.g. FBS, Fasting Blood Sugar, Glucose Fasting)
   - "HbA1c" (e.g. Glycosylated Hemoglobin, A1C)
   - "Total cholesterol" (e.g. Cholesterol Total, Serum Cholesterol)
   - "LDL cholesterol" (e.g. LDL, LDL-C)
   - "HDL cholesterol" (e.g. HDL, HDL-C)
   - "Triglycerides" (e.g. TG, TGL)
   - "Creatinine" (e.g. S. Creatinine, Serum Creatinine)
   - "Urea" (e.g. Blood Urea, Serum Urea)
   - "Sodium" (e.g. Na, Na+, Serum Sodium)
   - "Potassium" (e.g. K, K+, Serum Potassium)
   - "Total bilirubin" (e.g. Bilirubin Total, S. Bilirubin Total)
   - "SGPT (ALT)" (e.g. SGPT, ALT, Alanine Aminotransferase)
   - "SGOT (AST)" (e.g. SGOT, AST, Aspartate Aminotransferase)
   - "TSH" (e.g. Thyroid Stimulating Hormone, S. TSH)
   Keep other printed test names cleanly as written if they do not match any standard name above.
4. For reference ranges:
   - "12.0 - 16.0" -> ref_low: "12.0", ref_high: "16.0"
   - "< 200" or "Up to 200" -> ref_low: null, ref_high: "200"
   - "> 40" or "Above 40" -> ref_low: "40", ref_high: null
5. NEVER GUESS. If any value, unit, ref_low, or ref_high cannot be read clearly from the photo, set it to null.`;

const SCAN_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    is_readable_lab_report: {
      type: Type.BOOLEAN,
      description: 'True only if the photo is a readable printed lab report.',
    },
    unreadable_reason: {
      type: Type.STRING,
      nullable: true,
      description: 'Short explanation if blurry or not a lab report.',
    },
    panel: {
      type: Type.STRING,
      nullable: true,
      description: 'Lab panel or section title.',
    },
    tests: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          test: { type: Type.STRING },
          value: { type: Type.STRING, nullable: true },
          unit: { type: Type.STRING, nullable: true },
          ref_low: { type: Type.STRING, nullable: true },
          ref_high: { type: Type.STRING, nullable: true },
        },
        required: ['test'],
      },
    },
    culture: {
      type: Type.OBJECT,
      nullable: true,
      properties: {
        specimen: { type: Type.STRING, nullable: true },
        organism: { type: Type.STRING, nullable: true },
        colony_count: { type: Type.STRING, nullable: true },
        sensitivity: {
          type: Type.ARRAY,
          nullable: true,
          items: {
            type: Type.OBJECT,
            properties: {
              antibiotic: { type: Type.STRING },
              result: { type: Type.STRING },
            },
            required: ['antibiotic', 'result'],
          },
        },
      },
    },
  },
  required: ['is_readable_lab_report', 'tests'],
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseOptionalNumber(raw: unknown): number | null {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : null;
  }
  if (typeof raw === 'string') {
    const cleaned = raw.trim().replace(/,/g, '');
    if (cleaned === '') {
      return null;
    }
    if (/^-?\d+(\.\d+)?$/.test(cleaned)) {
      const parsed = Number(cleaned);
      return Number.isFinite(parsed) ? parsed : null;
    }
  }
  return null;
}

function parseOptionalValue(raw: unknown): number | string | null {
  if (raw === null || raw === undefined) {
    return null;
  }
  if (typeof raw === 'number') {
    return Number.isFinite(raw) ? raw : null;
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (trimmed === '' || trimmed.toLowerCase() === 'null') {
      return null;
    }
    const asNumber = parseOptionalNumber(trimmed);
    return asNumber !== null ? asNumber : trimmed;
  }
  return null;
}

function sanitizeScanResult(raw: unknown) {
  if (!isPlainObject(raw)) {
    return null;
  }

  const isReadable = raw.is_readable_lab_report === true;
  const unreadableReason =
    typeof raw.unreadable_reason === 'string' &&
    raw.unreadable_reason.trim().length > 0
      ? raw.unreadable_reason.trim()
      : null;

  const panel =
    typeof raw.panel === 'string' && raw.panel.trim().length > 0
      ? raw.panel.trim()
      : null;

  const tests = Array.isArray(raw.tests)
    ? raw.tests
        .filter(isPlainObject)
        .filter(
          (item) => typeof item.test === 'string' && item.test.trim().length > 0
        )
        .map((item) => ({
          test: (item.test as string).trim(),
          value: parseOptionalValue(item.value),
          unit:
            typeof item.unit === 'string' && item.unit.trim().length > 0
              ? item.unit.trim()
              : null,
          ref_low: parseOptionalNumber(item.ref_low),
          ref_high: parseOptionalNumber(item.ref_high),
        }))
    : [];

  let culture: {
    specimen: string | null;
    organism: string | null;
    colony_count: string | null;
    sensitivity: Array<{ antibiotic: string; result: string }>;
  } | null = null;

  if (isPlainObject(raw.culture)) {
    const rawOrganism =
      typeof raw.culture.organism === 'string' &&
      raw.culture.organism.trim().length > 0
        ? raw.culture.organism.trim()
        : null;

    const normalizedOrganism =
      rawOrganism &&
      /^(no\s*growth|none|nil|sterile|no\s*organism\s*isolated)$/i.test(
        rawOrganism
      )
        ? null
        : rawOrganism;

    const sensitivity = Array.isArray(raw.culture.sensitivity)
      ? raw.culture.sensitivity
          .filter(isPlainObject)
          .filter(
            (entry) =>
              typeof entry.antibiotic === 'string' &&
              entry.antibiotic.trim().length > 0
          )
          .map((entry) => {
            const rawRes =
              typeof entry.result === 'string'
                ? entry.result.trim().toUpperCase()
                : '';
            let result = rawRes;
            if (rawRes.startsWith('S')) result = 'S';
            else if (rawRes.startsWith('I')) result = 'I';
            else if (rawRes.startsWith('R')) result = 'R';
            return {
              antibiotic: (entry.antibiotic as string).trim(),
              result: result || 'S',
            };
          })
      : [];

    const specimen =
      typeof raw.culture.specimen === 'string' &&
      raw.culture.specimen.trim().length > 0
        ? raw.culture.specimen.trim()
        : null;

    const colonyCount =
      typeof raw.culture.colony_count === 'string' &&
      raw.culture.colony_count.trim().length > 0
        ? raw.culture.colony_count.trim()
        : null;

    if (specimen || normalizedOrganism || colonyCount || sensitivity.length > 0) {
      culture = {
        specimen,
        organism: normalizedOrganism,
        colony_count: colonyCount,
        sensitivity,
      };
    }
  }

  return {
    is_readable_lab_report: isReadable,
    unreadable_reason: unreadableReason,
    panel,
    tests,
    culture,
  };
}

function sanitizeExplainPayload(raw: unknown) {
  if (!isPlainObject(raw)) {
    return null;
  }

  const panel =
    typeof raw.panel === 'string' && raw.panel.trim().length > 0
      ? raw.panel.trim()
      : null;

  const age =
    typeof raw.age === 'number' || typeof raw.age === 'string'
      ? raw.age
      : null;

  const sex =
    typeof raw.sex === 'string' && raw.sex.trim().length > 0
      ? raw.sex.trim()
      : null;

  const tests = Array.isArray(raw.tests)
    ? raw.tests.filter(isPlainObject).map((item) => ({
        name: typeof item.name === 'string' ? item.name : '',
        value:
          typeof item.value === 'number' || typeof item.value === 'string'
            ? item.value
            : null,
        unit: typeof item.unit === 'string' ? item.unit : null,
        range: typeof item.range === 'string' ? item.range : '—',
        status: typeof item.status === 'string' ? item.status : 'Not checked',
      }))
    : [];

  const data_issues = Array.isArray(raw.data_issues)
    ? raw.data_issues.filter((entry): entry is string => typeof entry === 'string')
    : [];

  const overall =
    typeof raw.overall === 'string' && raw.overall.trim().length > 0
      ? raw.overall.trim()
      : '';

  const organism =
    typeof raw.organism === 'string' ? raw.organism : '';

  const resistant_antibiotics = Array.isArray(raw.resistant_antibiotics)
    ? raw.resistant_antibiotics.filter(
        (entry): entry is string => typeof entry === 'string'
      )
    : [];

  // Explicitly construct only the allowed rule-engine fields; never include patient_name.
  return {
    panel,
    age,
    sex,
    tests,
    data_issues,
    overall,
    organism,
    resistant_antibiotics,
  };
}

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  app.post('/api/explain', async (req, res) => {
    try {
      const body = req.body as unknown;
      if (!isPlainObject(body)) {
        res.status(400).json({ error: 'Invalid request body' });
        return;
      }

      const language =
        typeof body.language === 'string' && ALLOWED_LANGUAGES.has(body.language)
          ? body.language
          : null;

      if (!language) {
        res
          .status(400)
          .json({ error: 'Language must be English, Hindi, or Marathi' });
        return;
      }

      const sanitizedPayload = sanitizeExplainPayload(body.report);
      if (!sanitizedPayload || !sanitizedPayload.overall) {
        res.status(400).json({ error: 'Invalid rule engine payload' });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({ error: 'Explanation unavailable' });
        return;
      }

      const prompt = `Requested language: ${language}\n\nRule engine result JSON:\n${JSON.stringify(sanitizedPayload, null, 2)}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });

      const explanation = response.text?.trim();
      if (!explanation) {
        res.status(502).json({ error: 'Explanation unavailable' });
        return;
      }

      res.json({ explanation, language });
    } catch (error) {
      console.error('Gemini explanation error:', error);
      res.status(502).json({ error: 'Explanation unavailable' });
    }
  });

  // In-memory only: never writes or stores the uploaded image anywhere.
  app.post('/api/scan-report', async (req, res) => {
    try {
      const body = req.body as unknown;
      if (!isPlainObject(body)) {
        res.status(400).json({ error: 'Invalid request body.' });
        return;
      }

      const mimeType =
        typeof body.mimeType === 'string' &&
        ALLOWED_IMAGE_MIME_TYPES.has(body.mimeType)
          ? body.mimeType
          : null;

      const data =
        typeof body.data === 'string' && body.data.trim().length > 0
          ? body.data.trim()
          : null;

      if (!mimeType || !data) {
        res
          .status(400)
          .json({ error: 'Please provide a valid JPG or PNG image.' });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'Photo scanning is currently unavailable. Please try again later.',
        });
        return;
      }

      const imagePart = {
        inlineData: {
          mimeType,
          data,
        },
      };

      const textPart = {
        text: 'Extract ONLY the panel, test rows (test, value, unit, ref_low, ref_high), and culture details (if applicable) from this printed lab report photo. Do not extract patient name, phone, address, or ID. Leave any unclear value or range null.',
      };

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: { parts: [imagePart, textPart] },
        config: {
          systemInstruction: SCAN_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: SCAN_RESPONSE_SCHEMA,
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error:
            'Could not read this photo. Please take or choose a clearer photo of the printed lab report.',
        });
        return;
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error:
            'Could not read this photo clearly. Please take or choose a sharper photo of the lab report.',
        });
        return;
      }

      const extracted = sanitizeScanResult(parsed);
      if (!extracted) {
        res.status(502).json({
          error:
            'Could not read this photo clearly. Please take or choose a sharper photo of the lab report.',
        });
        return;
      }

      if (
        !extracted.is_readable_lab_report ||
        (extracted.tests.length === 0 && !extracted.culture)
      ) {
        res.status(422).json({
          error:
            extracted.unreadable_reason ||
            'This photo looks blurry or does not appear to be a printed lab report. Please try again with a clearer, well-lit photo.',
        });
        return;
      }

      res.json({
        panel: extracted.panel,
        tests: extracted.tests,
        culture: extracted.culture,
      });
    } catch (error) {
      console.error('Gemini scan report error:', error);
      res.status(502).json({
        error:
          'Unable to scan this photo right now. Please try again with a clearer JPG or PNG image.',
      });
    }
  });

  app.post('/api/suggest-tests', async (req, res) => {
    try {
      const body = req.body as unknown;
      if (!isPlainObject(body)) {
        res.status(400).json({ error: 'Invalid request body.' });
        return;
      }

      const rawSymptoms =
        typeof body.symptoms === 'string' ? body.symptoms.trim() : '';

      if (!rawSymptoms) {
        res.status(400).json({ error: 'Please describe your symptoms first.' });
        return;
      }

      const symptoms = rawSymptoms.slice(0, 2000);

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.',
        });
        return;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Symptoms described:\n${symptoms}`,
        config: {
          systemInstruction: SUGGEST_TESTS_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: SUGGEST_TESTS_RESPONSE_SCHEMA,
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error:
            'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.',
        });
        return;
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        res.status(502).json({
          error:
            'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.',
        });
        return;
      }

      const rawTests =
        isPlainObject(parsed) && Array.isArray(parsed.tests)
          ? parsed.tests
          : [];

      const tests: Array<{
        name: string;
        why: string;
        what_it_shows: string;
      }> = [];
      const seen = new Set<string>();

      for (const item of rawTests) {
        if (!isPlainObject(item) || typeof item.name !== 'string') {
          continue;
        }
        const exactName = item.name.trim();
        if (!ALLOWED_TEST_NAME_SET.has(exactName) || seen.has(exactName)) {
          continue;
        }
        seen.add(exactName);
        tests.push({
          name: exactName,
          why: typeof item.why === 'string' ? item.why.trim() : '',
          what_it_shows:
            typeof item.what_it_shows === 'string'
              ? item.what_it_shows.trim()
              : '',
        });
        if (tests.length >= 4) {
          break;
        }
      }

      res.json({ tests });
    } catch (error) {
      console.error('Gemini suggest tests error:', error);
      res.status(502).json({
        error:
          'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.',
      });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`LabLens server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
