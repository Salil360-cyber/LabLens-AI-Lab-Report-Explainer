import type { EvaluatedTest, ReportRuleResult, TestStatus } from './rules';
import {
  formatAgeSex,
  formatOrganism,
  formatReferenceRange,
  formatTestValue,
  type LabReport,
} from './types/labReport';

export const DOCTOR_SHEET_TITLE = 'Lab report summary for my doctor';

export const DOCTOR_SHEET_FOOTER =
  'Prepared with LabLens (demo, fictional data). Not medical advice.';

export const FIXED_DOCTOR_QUESTIONS: readonly string[] = [
  'Which results in this report matter most for my health right now?',
  'Do any of these tests need to be repeated, or should any follow-up tests be done?',
  'What next steps or follow-up check-ups do you recommend based on these results?',
];

export interface DoctorSheetFlaggedRow {
  test: string;
  valueText: string;
  isMissingValue: boolean;
  unit: string;
  range: string;
  status: TestStatus;
  statusLabel: string;
  dataIssue: string | null;
}

export interface DoctorVisitSummaryData {
  title: string;
  patientName: string | null;
  panel: string;
  collectedOn: string;
  ageSex: string;
  overall: ReportRuleResult['overall'];
  overallReason: string;
  hasNumericTests: boolean;
  flaggedRows: DoctorSheetFlaggedRow[];
  culture: {
    specimen: string;
    organism: string;
    isNoGrowth: boolean;
    resistantAntibiotics: string[];
  } | null;
  questions: string[];
  questionsSource: 'ai' | 'default';
  footer: string;
}

export function formatDoctorSheetStatus(evaluated?: EvaluatedTest): string {
  const status: TestStatus = evaluated?.status ?? 'Not checked';
  switch (status) {
    case 'CRITICAL_LOW':
      return 'CRITICAL (Low)';
    case 'CRITICAL_HIGH':
      return 'CRITICAL (High)';
    case 'LOW':
      return 'LOW';
    case 'HIGH':
      return 'HIGH';
    case 'Not checked':
      if (evaluated?.data_issue?.startsWith('UNIT_MISMATCH:')) {
        return 'Not checked (unit mismatch)';
      }
      if (evaluated?.data_issue?.startsWith('MISSING:')) {
        return 'Not checked (missing)';
      }
      return 'Not checked';
    case 'Normal':
    default:
      return 'Normal';
  }
}

function cleanQuestionLine(raw: string): string {
  return raw
    .trim()
    .replace(/^(?:[-*•–—]\s+|\d+[.)]\s+|[१२३४५६७८९०]+[.)]\s+)/u, '')
    .replace(/^\*\*|\*\*$/g, '')
    .replace(/^["'“‘]+|["'”’]+$/g, '')
    .trim();
}

/**
 * Extracts up to 3 doctor questions from a generated AI explanation (English, Hindi, or Marathi).
 * Returns null if no valid questions are found so callers can fall back to FIXED_DOCTOR_QUESTIONS.
 */
export function extractQuestionsFromExplanation(
  explanation: string | null | undefined
): string[] | null {
  if (!explanation || !explanation.trim()) {
    return null;
  }

  const lines = explanation
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const candidates: string[] = [];
  const seen = new Set<string>();

  const addCandidate = (raw: string) => {
    const cleaned = cleanQuestionLine(raw);
    if (cleaned.length < 8) {
      return;
    }
    const key = cleaned.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      candidates.push(cleaned);
    }
  };

  // Pass 1: Look for explicit question lines (ending with '?')
  for (const line of lines) {
    if (line.includes('?')) {
      // Handle cases where multiple questions appear on the same line
      const parts = line.match(/[^?]+\?/g);
      if (parts && parts.length > 0) {
        for (const part of parts) {
          addCandidate(part);
        }
      }
    }
  }

  if (candidates.length >= 3) {
    return candidates.slice(0, 3);
  }

  // Pass 2: If fewer than 3 lines ended with '?', look for numbered/bulleted items
  // near the bottom (often Hindi/Marathi questions may end with '।' instead of '?')
  const listItemRegex = /^(?:[-*•–—]\s+|\d+[.)]\s+|[१२३४५६७८९०]+[.)]\s+)/u;
  for (const line of lines) {
    if (listItemRegex.test(line)) {
      addCandidate(line);
    }
  }

  if (candidates.length === 0) {
    return null;
  }

  return candidates.slice(0, 3);
}

export function buildDoctorVisitSummary(
  report: LabReport,
  evaluation: ReportRuleResult,
  options: {
    optionalPatientName?: string;
    aiExplanation?: string | null;
  } = {}
): DoctorVisitSummaryData {
  const typedName = options.optionalPatientName?.trim() || '';
  const tests = report.tests ?? [];

  const flaggedRows: DoctorSheetFlaggedRow[] = [];
  tests.forEach((row, idx) => {
    const evaluated = evaluation.test_statuses[idx];
    const status: TestStatus = evaluated?.status ?? 'Not checked';
    if (status === 'Normal') {
      return;
    }
    const formattedVal = formatTestValue(row.value);
    flaggedRows.push({
      test: row.test,
      valueText: formattedVal.text,
      isMissingValue: formattedVal.isMissing,
      unit: row.unit || '—',
      range: formatReferenceRange(row.ref_low, row.ref_high),
      status,
      statusLabel: formatDoctorSheetStatus(evaluated),
      dataIssue: evaluated?.data_issue ?? null,
    });
  });

  const culture = report.culture
    ? (() => {
        const organismInfo = formatOrganism(report.culture.organism);
        return {
          specimen: report.culture.specimen || '—',
          organism: organismInfo.text,
          isNoGrowth: organismInfo.isNoGrowth,
          resistantAntibiotics: [...evaluation.resistant_antibiotics].sort(
            (a, b) => a.localeCompare(b)
          ),
        };
      })()
    : null;

  const extractedQuestions = extractQuestionsFromExplanation(
    options.aiExplanation
  );
  const questions =
    extractedQuestions && extractedQuestions.length > 0
      ? extractedQuestions
      : [...FIXED_DOCTOR_QUESTIONS];

  return {
    title: DOCTOR_SHEET_TITLE,
    patientName: typedName.length > 0 ? typedName : null,
    panel: report.panel || 'Laboratory Report',
    collectedOn: report.collected_on || '—',
    ageSex: formatAgeSex(report.age, report.sex),
    overall: evaluation.overall,
    overallReason: evaluation.overall_reason,
    hasNumericTests: tests.length > 0,
    flaggedRows,
    culture,
    questions,
    questionsSource:
      extractedQuestions && extractedQuestions.length > 0 ? 'ai' : 'default',
    footer: DOCTOR_SHEET_FOOTER,
  };
}

/**
 * Formats the Doctor Visit Summary into clean plain text suitable for pasting into WhatsApp.
 */
export function formatDoctorVisitPlainText(
  summary: DoctorVisitSummaryData
): string {
  const lines: string[] = [];

  lines.push(summary.title);
  lines.push('----------------------------------------');
  if (summary.patientName) {
    lines.push(`Patient: ${summary.patientName}`);
  }
  lines.push(`Panel: ${summary.panel}`);
  lines.push(`Collected on: ${summary.collectedOn}`);
  lines.push(`Age / Sex: ${summary.ageSex}`);
  lines.push('');

  lines.push(`Overall: ${summary.overall}`);
  lines.push(`Reason: ${summary.overallReason}`);
  lines.push('');

  if (summary.hasNumericTests) {
    lines.push('Values outside range or not checked:');
    if (summary.flaggedRows.length === 0) {
      lines.push(
        '- None (all numeric test values are within the lab reference range).'
      );
    } else {
      for (const row of summary.flaggedRows) {
        const valueWithUnit =
          row.isMissingValue || row.unit === '—'
            ? row.valueText
            : `${row.valueText} ${row.unit}`;
        lines.push(
          `- ${row.test}: ${valueWithUnit} | Lab range: ${row.range} | Status: ${row.statusLabel}`
        );
      }
    }
    lines.push('');
  }

  if (summary.culture) {
    lines.push('Culture report:');
    lines.push(`- Organism: ${summary.culture.organism}`);
    lines.push(
      `- Resistant antibiotics: ${
        summary.culture.resistantAntibiotics.length > 0
          ? summary.culture.resistantAntibiotics.join(', ')
          : 'None'
      }`
    );
    lines.push('');
  }

  lines.push('Questions to ask my doctor:');
  summary.questions.forEach((q, idx) => {
    lines.push(`${idx + 1}. ${q}`);
  });
  lines.push('');

  lines.push(summary.footer);

  return lines.join('\n');
}
