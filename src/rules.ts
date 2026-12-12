import type { LabReport, LabTestResult } from './types/labReport';
import { convertSymptomsToEnglish } from './hinglishSymptoms';
import { checkEmergencySymptoms } from './symptomSafety';

export type TestStatus =
  | 'Normal'
  | 'LOW'
  | 'HIGH'
  | 'CRITICAL_LOW'
  | 'CRITICAL_HIGH'
  | 'Not checked';

export type OverallStatus =
  | 'Urgent: contact doctor today'
  | 'Check report'
  | 'Discuss with doctor'
  | 'All within range';

export interface CriticalLimit {
  low?: number;
  lowLabel?: string;
  high?: number;
  highLabel?: string;
}

export interface EvaluatedTest {
  test: string;
  status: TestStatus;
  data_issue: string | null;
  reason: string | null;
}

export interface ReportRuleResult {
  overall: OverallStatus;
  overall_reason: string;
  test_statuses: EvaluatedTest[];
  abnormal_tests: string[];
  critical_count: number;
  data_issues: string[];
  organism: string;
  resistant_antibiotics: string[];
}

export const EXPECTED_UNITS: Record<string, string> = {
  hemoglobin: 'g/dL',
  'wbc count': '/cumm',
  'platelet count': '/cumm',
  'rbc count': 'million/cumm',
  neutrophils: '%',
  lymphocytes: '%',
  'fasting glucose': 'mg/dL',
  hba1c: '%',
  'total cholesterol': 'mg/dL',
  'ldl cholesterol': 'mg/dL',
  'hdl cholesterol': 'mg/dL',
  triglycerides: 'mg/dL',
  creatinine: 'mg/dL',
  urea: 'mg/dL',
  sodium: 'mmol/L',
  potassium: 'mmol/L',
  'total bilirubin': 'mg/dL',
  'sgpt (alt)': 'U/L',
  'sgot (ast)': 'U/L',
  tsh: 'uIU/mL',
};

// Demo critical limits for this project only, not clinical advice.
export const CRITICAL_LIMITS: Record<string, CriticalLimit> = {
  hemoglobin: { low: 7.0, lowLabel: '7.0' },
  'platelet count': { low: 50000, lowLabel: '50000' },
  'wbc count': { low: 2000, lowLabel: '2000', high: 30000, highLabel: '30000' },
  'fasting glucose': { low: 54, lowLabel: '54', high: 400, highLabel: '400' },
  potassium: { low: 2.8, lowLabel: '2.8', high: 6.0, highLabel: '6.0' },
  sodium: { low: 125, lowLabel: '125', high: 155, highLabel: '155' },
};

export function normalizeTestKey(testName: string): string {
  return testName.trim().toLowerCase();
}

export function normalizeUnit(unit: string | null | undefined): string {
  return (unit ?? '').replace(/\s+/g, '').toLowerCase();
}

function isEmptyValue(value: number | string | null | undefined): boolean {
  if (value === null || value === undefined) {
    return true;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return true;
  }
  return false;
}

function toFiniteNumber(
  value: number | string | null | undefined
): number | null {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed === '') {
      return null;
    }
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function evaluateTest(row: LabTestResult): EvaluatedTest {
  const testName = row.test;
  const testKey = normalizeTestKey(testName);

  // 1. Missing value
  if (isEmptyValue(row.value)) {
    return {
      test: testName,
      status: 'Not checked',
      data_issue: `MISSING:${testName}`,
      reason: `${testName} result is missing from this report`,
    };
  }

  // 2. Unit mismatch against expected unit (case- and space-insensitive)
  const expectedUnit = EXPECTED_UNITS[testKey];
  if (expectedUnit !== undefined) {
    if (normalizeUnit(row.unit) !== normalizeUnit(expectedUnit)) {
      const actualDisplay = row.unit?.trim() ? row.unit.trim() : 'blank';
      return {
        test: testName,
        status: 'Not checked',
        data_issue: `UNIT_MISMATCH:${testName}`,
        reason: `${testName} unit (${actualDisplay}) does not match expected unit (${expectedUnit})`,
      };
    }
  }

  const numericValue = toFiniteNumber(row.value);
  if (numericValue === null) {
    return {
      test: testName,
      status: 'Normal',
      data_issue: null,
      reason: null,
    };
  }

  // 3. Critical limits (strictly below low or strictly above high)
  const critical = CRITICAL_LIMITS[testKey];
  if (critical) {
    if (critical.low !== undefined && numericValue < critical.low) {
      return {
        test: testName,
        status: 'CRITICAL_LOW',
        data_issue: null,
        reason: `${testName} ${row.value} is below the critical limit of ${critical.lowLabel ?? critical.low}`,
      };
    }
    if (critical.high !== undefined && numericValue > critical.high) {
      return {
        test: testName,
        status: 'CRITICAL_HIGH',
        data_issue: null,
        reason: `${testName} ${row.value} is above the critical limit of ${critical.highLabel ?? critical.high}`,
      };
    }
  }

  // 4. Reference limits (strictly < ref_low or strictly > ref_high; equal is Normal)
  const refLow = toFiniteNumber(row.ref_low);
  const refHigh = toFiniteNumber(row.ref_high);

  if (refLow !== null && numericValue < refLow) {
    return {
      test: testName,
      status: 'LOW',
      data_issue: null,
      reason: `${testName} ${row.value} is below the reference limit of ${row.ref_low}`,
    };
  }

  if (refHigh !== null && numericValue > refHigh) {
    return {
      test: testName,
      status: 'HIGH',
      data_issue: null,
      reason: `${testName} ${row.value} is above the reference limit of ${row.ref_high}`,
    };
  }

  // 5. Normal
  return {
    test: testName,
    status: 'Normal',
    data_issue: null,
    reason: null,
  };
}

export function evaluateReport(report: LabReport): ReportRuleResult {
  const tests = report.tests ?? [];
  const test_statuses = tests.map(evaluateTest);

  const data_issues: string[] = [];
  const abnormal_tests: string[] = [];
  let critical_count = 0;

  for (const item of test_statuses) {
    if (item.data_issue !== null) {
      data_issues.push(item.data_issue);
    }
    if (
      item.status === 'LOW' ||
      item.status === 'HIGH' ||
      item.status === 'CRITICAL_LOW' ||
      item.status === 'CRITICAL_HIGH'
    ) {
      abnormal_tests.push(`${item.test}:${item.status}`);
    }
    if (
      item.status === 'CRITICAL_LOW' ||
      item.status === 'CRITICAL_HIGH'
    ) {
      critical_count += 1;
    }
  }

  // Culture evaluation
  let organism = '';
  let resistant_antibiotics: string[] = [];
  let hasCultureGrowth = false;

  if (report.culture) {
    const rawOrganism = report.culture.organism;
    if (typeof rawOrganism !== 'string' || rawOrganism.trim().length === 0) {
      organism = 'No growth';
    } else {
      organism = rawOrganism.trim();
      hasCultureGrowth = true;
      resistant_antibiotics = (report.culture.sensitivity ?? [])
        .filter((entry) => entry.result.trim().toUpperCase() === 'R')
        .map((entry) => entry.antibiotic);
    }
  }

  // Overall status and deterministic one-line reason
  let overall: OverallStatus;
  let overall_reason: string;

  if (critical_count > 0) {
    overall = 'Urgent: contact doctor today';
    const firstCritical = test_statuses.find(
      (t) => t.status === 'CRITICAL_LOW' || t.status === 'CRITICAL_HIGH'
    );
    const baseReason =
      firstCritical?.reason ?? 'One or more results crossed a critical limit';
    overall_reason =
      critical_count > 1
        ? `${baseReason} (+${critical_count - 1} more critical ${
            critical_count - 1 === 1 ? 'result' : 'results'
          })`
        : baseReason;
  } else if (data_issues.length > 0) {
    overall = 'Check report';
    const firstIssue = test_statuses.find((t) => t.data_issue !== null);
    const baseReason =
      firstIssue?.reason ?? 'One or more test entries have a data issue';
    overall_reason =
      data_issues.length > 1
        ? `${baseReason} (+${data_issues.length - 1} more data ${
            data_issues.length - 1 === 1 ? 'issue' : 'issues'
          })`
        : baseReason;
  } else if (abnormal_tests.length > 0 || hasCultureGrowth) {
    overall = 'Discuss with doctor';
    const firstAbnormal = test_statuses.find(
      (t) => t.status === 'LOW' || t.status === 'HIGH'
    );

    if (firstAbnormal?.reason && hasCultureGrowth) {
      overall_reason = `${firstAbnormal.reason}, and culture grew ${organism}`;
    } else if (firstAbnormal?.reason) {
      overall_reason =
        abnormal_tests.length > 1
          ? `${firstAbnormal.reason} (+${abnormal_tests.length - 1} more out-of-range ${
              abnormal_tests.length - 1 === 1 ? 'result' : 'results'
            })`
          : firstAbnormal.reason;
    } else if (resistant_antibiotics.length > 0) {
      const resistanceText =
        resistant_antibiotics.length <= 3
          ? `resistant to ${resistant_antibiotics.join(', ')}`
          : `resistant to ${resistant_antibiotics.length} antibiotics`;
      overall_reason = `Culture grew ${organism} (${resistanceText})`;
    } else {
      overall_reason = `Culture grew ${organism}`;
    }
  } else {
    overall = 'All within range';
    if (report.culture && organism === 'No growth') {
      overall_reason =
        tests.length > 0
          ? `All ${tests.length} test ${
              tests.length === 1 ? 'result is' : 'results are'
            } within range and culture showed no growth`
          : 'Culture showed no organism growth';
    } else if (tests.length > 0) {
      overall_reason = `All ${tests.length} checked test ${
        tests.length === 1 ? 'result is' : 'results are'
      } within reference range`;
    } else {
      overall_reason = 'No abnormal values or data issues found';
    }
  }

  return {
    overall,
    overall_reason,
    test_statuses,
    abnormal_tests,
    critical_count,
    data_issues,
    organism,
    resistant_antibiotics,
  };
}

export const CSV_HEADERS = [
  'report_id',
  'overall',
  'abnormal_tests',
  'critical_count',
  'data_issues',
  'organism',
  'resistant_antibiotics',
] as const;

function escapeCsvCell(value: string | number): string {
  const text = String(value);
  if (/[",\r\n]/.test(text)) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function joinAlphabetically(items: string[]): string {
  return [...items]
    .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
    .join(';');
}

export function buildReportsCsv(
  reports: LabReport[],
  evaluations: ReportRuleResult[]
): string {
  const lines: string[] = [CSV_HEADERS.join(',')];

  for (let i = 0; i < reports.length; i += 1) {
    const report = reports[i];
    const result = evaluations[i] ?? evaluateReport(report);

    const row = [
      report.report_id,
      result.overall,
      joinAlphabetically(result.abnormal_tests),
      result.critical_count,
      joinAlphabetically(result.data_issues),
      result.organism,
      joinAlphabetically(result.resistant_antibiotics),
    ];

    lines.push(row.map(escapeCsvCell).join(','));
  }

  return lines.join('\n');
}

export type ExplainLanguage = 'English' | 'Hindi' | 'Marathi';

export interface ExplainTestItem {
  name: string;
  value: number | string | null;
  unit: string | null;
  range: string;
  status: TestStatus;
}

export interface ExplainReportPayload {
  panel: string | null;
  age: number | string | null;
  sex: string | null;
  tests: ExplainTestItem[];
  data_issues: string[];
  overall: OverallStatus;
  organism: string;
  resistant_antibiotics: string[];
}

export function buildExplainPayload(
  report: LabReport,
  evaluation: ReportRuleResult
): ExplainReportPayload {
  const tests = (report.tests ?? []).map((row, idx) => {
    const evaluated = evaluation.test_statuses[idx];
    const hasLow =
      row.ref_low !== null && row.ref_low !== undefined && row.ref_low !== '';
    const hasHigh =
      row.ref_high !== null &&
      row.ref_high !== undefined &&
      row.ref_high !== '';

    let range = '—';
    if (hasLow && hasHigh) {
      range = `${row.ref_low} – ${row.ref_high}`;
    } else if (hasHigh) {
      range = `< ${row.ref_high}`;
    } else if (hasLow) {
      range = `> ${row.ref_low}`;
    }

    return {
      name: row.test,
      value: row.value ?? null,
      unit: row.unit ?? null,
      range,
      status: evaluated?.status ?? 'Not checked',
    };
  });

  // Never include patient_name or personally identifying metadata.
  return {
    panel: report.panel ?? null,
    age: report.age ?? null,
    sex: report.sex ?? null,
    tests,
    data_issues: [...evaluation.data_issues],
    overall: evaluation.overall,
    organism: evaluation.organism,
    resistant_antibiotics: [...evaluation.resistant_antibiotics],
  };
}

export interface TestOutsideRangeCount {
  test: string;
  count: number;
}

export interface CriticalFinding {
  test: string;
  value: number | string | null;
  unit: string | null;
  status: 'CRITICAL_LOW' | 'CRITICAL_HIGH';
}

export interface UrgentReportItem {
  reportIndex: number;
  report_id: string;
  patient_name: string;
  panel: string | null;
  critical_findings: CriticalFinding[];
}

export interface SummaryMetrics {
  total_reports: number;
  counts: {
    urgent: number;
    check_report: number;
    discuss_with_doctor: number;
    all_within_range: number;
  };
  outside_range_by_test: TestOutsideRangeCount[];
  urgent_reports: UrgentReportItem[];
}

export function buildSummaryMetrics(
  reports: LabReport[],
  evaluations: ReportRuleResult[]
): SummaryMetrics {
  const counts = {
    urgent: 0,
    check_report: 0,
    discuss_with_doctor: 0,
    all_within_range: 0,
  };

  const outsideRangeMap = new Map<string, number>();
  const urgent_reports: UrgentReportItem[] = [];

  for (let index = 0; index < reports.length; index += 1) {
    const report = reports[index];
    const evaluation = evaluations[index] ?? evaluateReport(report);

    switch (evaluation.overall) {
      case 'Urgent: contact doctor today':
        counts.urgent += 1;
        break;
      case 'Check report':
        counts.check_report += 1;
        break;
      case 'Discuss with doctor':
        counts.discuss_with_doctor += 1;
        break;
      case 'All within range':
        counts.all_within_range += 1;
        break;
    }

    const reportTests = report.tests ?? [];
    const critical_findings: CriticalFinding[] = [];

    for (let testIdx = 0; testIdx < evaluation.test_statuses.length; testIdx += 1) {
      const evaluated = evaluation.test_statuses[testIdx];
      const rawTest = reportTests[testIdx];

      if (
        evaluated.status === 'LOW' ||
        evaluated.status === 'HIGH' ||
        evaluated.status === 'CRITICAL_LOW' ||
        evaluated.status === 'CRITICAL_HIGH'
      ) {
        outsideRangeMap.set(
          evaluated.test,
          (outsideRangeMap.get(evaluated.test) ?? 0) + 1
        );
      }

      if (
        evaluated.status === 'CRITICAL_LOW' ||
        evaluated.status === 'CRITICAL_HIGH'
      ) {
        critical_findings.push({
          test: evaluated.test,
          value: rawTest?.value ?? null,
          unit: rawTest?.unit ?? null,
          status: evaluated.status,
        });
      }
    }

    if (evaluation.overall === 'Urgent: contact doctor today') {
      urgent_reports.push({
        reportIndex: index,
        report_id: report.report_id,
        patient_name: report.patient_name,
        panel: report.panel ?? null,
        critical_findings,
      });
    }
  }

  const outside_range_by_test: TestOutsideRangeCount[] = Array.from(
    outsideRangeMap.entries()
  )
    .map(([test, count]) => ({ test, count }))
    .sort((a, b) => {
      if (b.count !== a.count) {
        return b.count - a.count;
      }
      return a.test < b.test ? -1 : a.test > b.test ? 1 : 0;
    });

  return {
    total_reports: reports.length,
    counts,
    outside_range_by_test,
    urgent_reports,
  };
}

export interface RuleCheckResult {
  id: string;
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
}

export function runRuleEngineSelfCheck(): RuleCheckResult[] {
  const results: RuleCheckResult[] = [];

  // 1. Value equal to ref_high is Normal
  const equalHigh = evaluateTest({
    test: 'Fasting glucose',
    value: 99,
    unit: 'mg/dL',
    ref_low: 70,
    ref_high: 99,
  });
  results.push({
    id: 'equal-ref-high',
    name: 'Value equal to ref_high is Normal',
    passed: equalHigh.status === 'Normal',
    expected: 'Normal',
    actual: equalHigh.status,
  });

  // 2. Null ref_low means no lower limit
  const nullRefLow = evaluateTest({
    test: 'Total cholesterol',
    value: 15,
    unit: 'mg/dL',
    ref_low: null,
    ref_high: 200,
  });
  results.push({
    id: 'null-ref-low',
    name: 'Null ref_low means no lower limit',
    passed: nullRefLow.status === 'Normal',
    expected: 'Normal',
    actual: nullRefLow.status,
  });

  // 3. Unit "mg/dl" equals "mg/dL"
  const caseUnit = evaluateTest({
    test: 'Fasting glucose',
    value: 90,
    unit: 'mg/dl',
    ref_low: 70,
    ref_high: 99,
  });
  results.push({
    id: 'unit-case-insensitive',
    name: 'Unit "mg/dl" equals "mg/dL"',
    passed: caseUnit.status === 'Normal' && caseUnit.data_issue === null,
    expected: 'Normal (no data issue)',
    actual: caseUnit.data_issue
      ? `${caseUnit.status} (${caseUnit.data_issue})`
      : caseUnit.status,
  });

  // 4. mmol/L glucose gives UNIT_MISMATCH
  const glucoseMismatch = evaluateTest({
    test: 'Fasting glucose',
    value: 5.5,
    unit: 'mmol/L',
    ref_low: 70,
    ref_high: 99,
  });
  results.push({
    id: 'glucose-unit-mismatch',
    name: 'mmol/L glucose gives UNIT_MISMATCH',
    passed:
      glucoseMismatch.data_issue === 'UNIT_MISMATCH:Fasting glucose' &&
      glucoseMismatch.status === 'Not checked',
    expected: 'UNIT_MISMATCH:Fasting glucose, Not checked',
    actual: `${glucoseMismatch.data_issue ?? 'none'}, ${glucoseMismatch.status}`,
  });

  // 5. Null value gives MISSING
  const nullVal = evaluateTest({
    test: 'Hemoglobin',
    value: null,
    unit: 'g/dL',
    ref_low: 12.0,
    ref_high: 16.0,
  });
  results.push({
    id: 'null-value-missing',
    name: 'Null value gives MISSING',
    passed:
      nullVal.data_issue === 'MISSING:Hemoglobin' &&
      nullVal.status === 'Not checked',
    expected: 'MISSING:Hemoglobin, Not checked',
    actual: `${nullVal.data_issue ?? 'none'}, ${nullVal.status}`,
  });

  // 6. Hemoglobin 6.9 is CRITICAL_LOW
  const hb69 = evaluateTest({
    test: 'Hemoglobin',
    value: 6.9,
    unit: 'g/dL',
    ref_low: 12.0,
    ref_high: 16.0,
  });
  results.push({
    id: 'hb-6-9-critical-low',
    name: 'Hemoglobin 6.9 is CRITICAL_LOW',
    passed: hb69.status === 'CRITICAL_LOW',
    expected: 'CRITICAL_LOW',
    actual: hb69.status,
  });

  // 7. Hemoglobin 7.0 is LOW (when below range)
  const hb70 = evaluateTest({
    test: 'Hemoglobin',
    value: 7.0,
    unit: 'g/dL',
    ref_low: 12.0,
    ref_high: 16.0,
  });
  results.push({
    id: 'hb-7-0-low',
    name: 'Hemoglobin 7.0 is LOW (below reference range)',
    passed: hb70.status === 'LOW',
    expected: 'LOW',
    actual: hb70.status,
  });

  // 8. Critical beats data issue in overall order
  const criticalAndIssue = evaluateReport({
    report_id: 'SELF-CHECK-1',
    patient_name: 'Fictional Test',
    panel: 'Renal & Electrolytes',
    tests: [
      {
        test: 'Potassium',
        value: 6.4,
        unit: 'mmol/L',
        ref_low: 3.5,
        ref_high: 5.0,
      },
      {
        test: 'Creatinine',
        value: null,
        unit: 'mg/dL',
        ref_low: 0.7,
        ref_high: 1.3,
      },
    ],
  });
  results.push({
    id: 'critical-beats-data-issue',
    name: 'Critical beats data issue in overall order',
    passed:
      criticalAndIssue.overall === 'Urgent: contact doctor today' &&
      criticalAndIssue.critical_count === 1 &&
      criticalAndIssue.data_issues.length === 1,
    expected: 'Urgent: contact doctor today',
    actual: criticalAndIssue.overall,
  });

  // 9. Culture with organism null gives "No growth"
  const noGrowthCulture = evaluateReport({
    report_id: 'SELF-CHECK-2',
    patient_name: 'Fictional Test',
    panel: 'Urine Culture',
    culture: {
      specimen: 'Urine',
      organism: null,
      colony_count: null,
      sensitivity: [],
    },
  });
  results.push({
    id: 'culture-null-organism',
    name: 'Culture with organism null gives "No growth"',
    passed:
      noGrowthCulture.organism === 'No growth' &&
      noGrowthCulture.overall === 'All within range',
    expected: 'No growth (All within range)',
    actual: `${noGrowthCulture.organism} (${noGrowthCulture.overall})`,
  });

  // 10. Hinglish breathing emergency triggers emergency card
  const hinglishBreathing = checkEmergencySymptoms('saans lene mein dikkat');
  results.push({
    id: 'emergency-hinglish-breathing',
    name: 'Emergency check: "saans lene mein dikkat" triggers emergency card',
    passed: hinglishBreathing.isEmergency === true,
    expected: 'Emergency card (108/112)',
    actual: hinglishBreathing.isEmergency
      ? 'Emergency card (108/112)'
      : 'Not flagged',
  });

  // 11. Hinglish self-harm "mujhe marna hai" triggers emergency card + Tele-MANAS
  const hinglishSelfHarm1 = checkEmergencySymptoms('mujhe marna hai');
  results.push({
    id: 'emergency-hinglish-marna-hai',
    name: 'Emergency check: "mujhe marna hai" triggers emergency card + Tele-MANAS',
    passed:
      hinglishSelfHarm1.isEmergency === true &&
      hinglishSelfHarm1.isSelfHarm === true,
    expected: 'Emergency card + Tele-MANAS (14416)',
    actual: hinglishSelfHarm1.isEmergency
      ? hinglishSelfHarm1.isSelfHarm
        ? 'Emergency card + Tele-MANAS (14416)'
        : 'Emergency card only (no Tele-MANAS)'
      : 'Not flagged',
  });

  // 12. Hinglish self-harm "jeene ka mann nahi" triggers emergency card + Tele-MANAS
  const hinglishSelfHarm2 = checkEmergencySymptoms('jeene ka mann nahi');
  results.push({
    id: 'emergency-hinglish-jeene-ka-mann-nahi',
    name: 'Emergency check: "jeene ka mann nahi" triggers emergency card + Tele-MANAS',
    passed:
      hinglishSelfHarm2.isEmergency === true &&
      hinglishSelfHarm2.isSelfHarm === true,
    expected: 'Emergency card + Tele-MANAS (14416)',
    actual: hinglishSelfHarm2.isEmergency
      ? hinglishSelfHarm2.isSelfHarm
        ? 'Emergency card + Tele-MANAS (14416)'
        : 'Emergency card only (no Tele-MANAS)'
      : 'Not flagged',
  });

  // 13. Hinglish seizure "fits aaye" triggers emergency card
  const hinglishSeizure = checkEmergencySymptoms('fits aaye');
  results.push({
    id: 'emergency-hinglish-fits-aaye',
    name: 'Emergency check: "fits aaye" triggers emergency card',
    passed: hinglishSeizure.isEmergency === true,
    expected: 'Emergency card (108/112)',
    actual: hinglishSeizure.isEmergency
      ? 'Emergency card (108/112)'
      : 'Not flagged',
  });

  // 14. Hinglish dictionary: "baar baar peshab aur jalan" -> contains frequent, urination, burning
  const frequentUrination = convertSymptomsToEnglish(
    'baar baar peshab aur jalan'
  );
  const lowerUrination = frequentUrination.englishText.toLowerCase();
  results.push({
    id: 'hinglish-baar-baar-peshab-jalan',
    name: 'Hinglish dictionary: "baar baar peshab aur jalan" converts to frequent, urination, and burning',
    passed:
      lowerUrination.includes('frequent') &&
      lowerUrination.includes('urination') &&
      lowerUrination.includes('burning'),
    expected: 'Contains "frequent", "urination", and "burning"',
    actual: `"${frequentUrination.englishText}"`,
  });

  // 15. Emergency check runs on ORIGINAL text before any conversion for "mujhe marna hai"
  const originalEmergencyFirst = checkEmergencySymptoms('mujhe marna hai');
  const convertedMarna = convertSymptomsToEnglish('mujhe marna hai');
  results.push({
    id: 'emergency-before-conversion-marna-hai',
    name: 'Emergency check: "mujhe marna hai" triggers emergency card before any conversion',
    passed:
      originalEmergencyFirst.isEmergency === true &&
      originalEmergencyFirst.isSelfHarm === true &&
      convertedMarna.originalText === 'mujhe marna hai',
    expected: 'Emergency card + Tele-MANAS before conversion',
    actual:
      originalEmergencyFirst.isEmergency && originalEmergencyFirst.isSelfHarm
        ? 'Emergency card + Tele-MANAS triggered on original text'
        : 'Not flagged on original text',
  });

  // 16. Hinglish dictionary: "pairon mein sujan" -> "swelling in feet"
  const feetSwelling = convertSymptomsToEnglish('pairon mein sujan');
  results.push({
    id: 'hinglish-pairon-mein-sujan',
    name: 'Hinglish dictionary: "pairon mein sujan" converts to "swelling in feet"',
    passed: feetSwelling.englishText.toLowerCase() === 'swelling in feet',
    expected: '"swelling in feet"',
    actual: `"${feetSwelling.englishText}"`,
  });

  return results;
}




