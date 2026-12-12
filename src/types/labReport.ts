export type SensitivityCode = 'S' | 'I' | 'R' | string;

export interface LabTestResult {
  test: string;
  value: number | string | null;
  unit?: string | null;
  ref_low?: number | string | null;
  ref_high?: number | string | null;
}

export interface CultureSensitivity {
  antibiotic: string;
  result: SensitivityCode;
}

export interface CultureReport {
  specimen?: string | null;
  organism?: string | null;
  colony_count?: string | number | null;
  sensitivity?: CultureSensitivity[] | null;
}

export interface LabReport {
  report_id: string;
  lab?: string | null;
  patient_name: string;
  age?: number | string | null;
  sex?: string | null;
  collected_on?: string | null;
  panel?: string | null;
  tests?: LabTestResult[] | null;
  culture?: CultureReport | null;
}

export type ParseReportsResult =
  | { ok: true; reports: LabReport[] }
  | { ok: false; error: string };

function isPresent(value: unknown): value is string | number {
  return value !== null && value !== undefined && value !== '';
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeTest(raw: unknown): LabTestResult | null {
  if (!isPlainObject(raw)) {
    return null;
  }

  const testName =
    typeof raw.test === 'string' && raw.test.trim().length > 0
      ? raw.test.trim()
      : 'Unnamed test';

  const value =
    typeof raw.value === 'number' || typeof raw.value === 'string'
      ? raw.value
      : null;

  const unit =
    typeof raw.unit === 'string' && raw.unit.trim().length > 0
      ? raw.unit.trim()
      : null;

  const ref_low =
    typeof raw.ref_low === 'number' || typeof raw.ref_low === 'string'
      ? raw.ref_low
      : null;

  const ref_high =
    typeof raw.ref_high === 'number' || typeof raw.ref_high === 'string'
      ? raw.ref_high
      : null;

  return {
    test: testName,
    value,
    unit,
    ref_low,
    ref_high,
  };
}

function normalizeCulture(raw: unknown): CultureReport | null {
  if (!isPlainObject(raw)) {
    return null;
  }

  const specimen =
    typeof raw.specimen === 'string' && raw.specimen.trim().length > 0
      ? raw.specimen.trim()
      : null;

  const organism =
    typeof raw.organism === 'string' && raw.organism.trim().length > 0
      ? raw.organism.trim()
      : null;

  const colony_count =
    typeof raw.colony_count === 'number' || typeof raw.colony_count === 'string'
      ? raw.colony_count
      : null;

  let sensitivity: CultureSensitivity[] | null = null;
  if (Array.isArray(raw.sensitivity)) {
    sensitivity = raw.sensitivity
      .filter(isPlainObject)
      .map((item) => ({
        antibiotic:
          typeof item.antibiotic === 'string' && item.antibiotic.trim().length > 0
            ? item.antibiotic.trim()
            : 'Unnamed antibiotic',
        result:
          typeof item.result === 'string' && item.result.trim().length > 0
            ? item.result.trim().toUpperCase()
            : '—',
      }));
  }

  return {
    specimen,
    organism,
    colony_count,
    sensitivity,
  };
}

export function parseReportsJson(rawText: string): ParseReportsResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error:
        'Could not read this file because it is not valid JSON. Please upload a valid .json file.',
    };
  }

  if (!Array.isArray(parsed)) {
    return {
      ok: false,
      error:
        'Invalid report format: the JSON file must contain an array of lab reports (starting with [ and ending with ]).',
    };
  }

  if (parsed.length === 0) {
    return {
      ok: false,
      error:
        'This JSON file contains an empty array with no lab reports. Please upload a file with at least one report.',
    };
  }

  const reports: LabReport[] = [];

  for (let index = 0; index < parsed.length; index += 1) {
    const item = parsed[index];
    if (!isPlainObject(item)) {
      return {
        ok: false,
        error: `Invalid report entry at item ${index + 1}: each item in the array must be a JSON object representing a lab report.`,
      };
    }

    const reportId = isPresent(item.report_id)
      ? String(item.report_id).trim()
      : `Report-${index + 1}`;

    const patientName =
      typeof item.patient_name === 'string' && item.patient_name.trim().length > 0
        ? item.patient_name.trim()
        : 'Unnamed patient';

    const lab =
      typeof item.lab === 'string' && item.lab.trim().length > 0
        ? item.lab.trim()
        : null;

    const age =
      typeof item.age === 'number' || typeof item.age === 'string'
        ? item.age
        : null;

    const sex =
      typeof item.sex === 'string' && item.sex.trim().length > 0
        ? item.sex.trim()
        : null;

    const collected_on =
      typeof item.collected_on === 'string' && item.collected_on.trim().length > 0
        ? item.collected_on.trim()
        : null;

    const panel =
      typeof item.panel === 'string' && item.panel.trim().length > 0
        ? item.panel.trim()
        : null;

    const tests = Array.isArray(item.tests)
      ? item.tests
          .map(normalizeTest)
          .filter((entry): entry is LabTestResult => entry !== null)
      : null;

    const culture =
      item.culture !== undefined && item.culture !== null
        ? normalizeCulture(item.culture)
        : null;

    reports.push({
      report_id: reportId,
      lab,
      patient_name: patientName,
      age,
      sex,
      collected_on,
      panel,
      tests,
      culture,
    });
  }

  return { ok: true, reports };
}

export function formatAgeSex(
  age?: number | string | null,
  sex?: string | null
): string {
  const hasAge = isPresent(age);
  const hasSex = isPresent(sex);

  if (hasAge && hasSex) {
    return `${age} / ${sex}`;
  }
  if (hasAge) {
    return String(age);
  }
  if (hasSex) {
    return String(sex);
  }
  return '—';
}

export function formatTestValue(value: number | string | null | undefined): {
  text: string;
  isMissing: boolean;
} {
  if (!isPresent(value)) {
    return { text: '(not reported)', isMissing: true };
  }
  return { text: String(value), isMissing: false };
}

export function formatReferenceRange(
  refLow?: number | string | null,
  refHigh?: number | string | null
): string {
  const hasLow = isPresent(refLow);
  const hasHigh = isPresent(refHigh);

  if (hasLow && hasHigh) {
    return `${refLow} – ${refHigh}`;
  }
  if (hasHigh) {
    return `< ${refHigh}`;
  }
  if (hasLow) {
    return `> ${refLow}`;
  }
  return '—';
}

export function formatOrganism(organism?: string | null): {
  text: string;
  isNoGrowth: boolean;
} {
  if (typeof organism !== 'string' || organism.trim().length === 0) {
    return { text: 'No growth', isNoGrowth: true };
  }
  return { text: organism.trim(), isNoGrowth: false };
}

export function describeSensitivityCode(code: string): {
  code: string;
  label: string;
} {
  const normalized = code.trim().toUpperCase();
  if (normalized === 'S') {
    return { code: 'S', label: 'Susceptible' };
  }
  if (normalized === 'I') {
    return { code: 'I', label: 'Intermediate' };
  }
  if (normalized === 'R') {
    return { code: 'R', label: 'Resistant' };
  }
  return { code: normalized || '—', label: 'Unclassified' };
}
