import { Fragment, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileText,
  Info,
} from 'lucide-react';
import {
  describeSensitivityCode,
  formatAgeSex,
  formatOrganism,
  formatReferenceRange,
  formatTestValue,
  type LabReport,
} from '../types/labReport';
import type {
  EvaluatedTest,
  ExplainLanguage,
  ReportRuleResult,
  TestStatus,
} from '../rules';
import { getTestInfo } from '../testInfo';
import { DoctorVisitSheet } from './DoctorVisitSheet';
import { LifestyleTipsSection } from './LifestyleTipsSection';
import { OverallPill } from './OverallPill';
import { ReportExplanation } from './ReportExplanation';
import { TestInfoModal } from './TestInfoModal';

interface ReportDetailProps {
  report: LabReport;
  evaluation: ReportRuleResult;
  currentIndex: number;
  totalReports: number;
  backLabel?: string;
  onBack: () => void;
  onSelectIndex: (index: number) => void;
}

function getResultCellStyle(status: TestStatus): {
  cellBg: string;
  valueText: string;
  statusText: string;
  statusLabel: string;
} {
  switch (status) {
    case 'CRITICAL_LOW':
      return {
        cellBg: 'bg-red-50',
        valueText: 'text-red-900 font-bold',
        statusText: 'text-red-800 font-bold',
        statusLabel: 'CRITICAL LOW',
      };
    case 'CRITICAL_HIGH':
      return {
        cellBg: 'bg-red-50',
        valueText: 'text-red-900 font-bold',
        statusText: 'text-red-800 font-bold',
        statusLabel: 'CRITICAL HIGH',
      };
    case 'LOW':
      return {
        cellBg: 'bg-amber-50',
        valueText: 'text-amber-950 font-semibold',
        statusText: 'text-amber-900 font-semibold',
        statusLabel: 'LOW',
      };
    case 'HIGH':
      return {
        cellBg: 'bg-amber-50',
        valueText: 'text-amber-950 font-semibold',
        statusText: 'text-amber-900 font-semibold',
        statusLabel: 'HIGH',
      };
    case 'Not checked':
      return {
        cellBg: 'bg-slate-50/70',
        valueText: 'text-slate-700 font-medium',
        statusText: 'text-slate-600 font-medium',
        statusLabel: 'Not checked',
      };
    case 'Normal':
    default:
      return {
        cellBg: '',
        valueText: 'text-slate-900 font-semibold',
        statusText: 'text-slate-500 font-medium',
        statusLabel: 'Normal',
      };
  }
}

function formatStatusLabelWithIssue(evaluated?: EvaluatedTest): string {
  if (!evaluated) {
    return 'Not checked';
  }
  const base = getResultCellStyle(evaluated.status).statusLabel;
  if (
    evaluated.status === 'Not checked' &&
    evaluated.data_issue?.startsWith('UNIT_MISMATCH:')
  ) {
    return `${base} · unit mismatch`;
  }
  return base;
}

function getInlineRangeContext(
  testName: string,
  status: TestStatus,
  language: ExplainLanguage
): string | null {
  if (
    status !== 'LOW' &&
    status !== 'HIGH' &&
    status !== 'CRITICAL_LOW' &&
    status !== 'CRITICAL_HIGH'
  ) {
    return null;
  }

  const info = getTestInfo(testName);
  if (!info) {
    return null;
  }

  const copy = info.copy[language];
  if (status === 'HIGH' || status === 'CRITICAL_HIGH') {
    return copy.highLinkedWith;
  }
  return copy.lowLinkedWith;
}

export function ReportDetail({
  report,
  evaluation,
  currentIndex,
  totalReports,
  backLabel = 'Back to Reports',
  onBack,
  onSelectIndex,
}: ReportDetailProps) {
  const [language, setLanguage] = useState<ExplainLanguage>('English');
  const [explanations, setExplanations] = useState<Record<string, string>>({});
  const [showDoctorSheet, setShowDoctorSheet] = useState(false);
  const [activeInfoTestName, setActiveInfoTestName] = useState<string | null>(
    null
  );

  const reportKey = `${currentIndex}-${report.report_id}`;

  useEffect(() => {
    setShowDoctorSheet(false);
  }, [reportKey]);

  const activeExplanationForReport =
    explanations[`${reportKey}:${language}`] ??
    Object.entries(explanations).find(([key]) =>
      key.startsWith(`${reportKey}:`)
    )?.[1] ??
    null;

  const handleSaveExplanation = (cacheKey: string, explanationText: string) => {
    setExplanations((prev) => ({
      ...prev,
      [cacheKey]: explanationText,
    }));
  };

  const tests = report.tests ?? [];
  const hasTests = tests.length > 0;
  const culture = report.culture ?? null;
  const organismInfo = culture ? formatOrganism(culture.organism) : null;
  const sensitivityRows = culture?.sensitivity ?? [];

  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < totalReports - 1;

  const activeInfoEntry = activeInfoTestName
    ? getTestInfo(activeInfoTestName)
    : null;

  if (showDoctorSheet) {
    return (
      <DoctorVisitSheet
        report={report}
        evaluation={evaluation}
        aiExplanation={activeExplanationForReport}
        onBack={() => {
          setShowDoctorSheet(false);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    );
  }

  return (
    <article aria-labelledby="report-panel-heading" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 -ml-2 text-base font-semibold text-[#5ED8CD] transition-colors hover:bg-[#2EC4B6]/10 hover:text-[#9DF0E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{backLabel}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setShowDoctorSheet(true);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/45 bg-[#102233]/80 px-4 py-2 text-sm font-semibold text-[#EFF5FA] transition-colors hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:text-base"
          >
            <FileText
              className="h-4 w-4 shrink-0 text-[#2EC4B6]"
              aria-hidden="true"
            />
            <span>Doctor visit sheet</span>
          </button>

          {totalReports > 1 && (
            <div className="flex items-center gap-2">
              <span className="mr-1 text-sm text-[#9BB0C4] tabular-nums">
                {currentIndex + 1} of {totalReports}
              </span>
              <button
                type="button"
                onClick={() => onSelectIndex(currentIndex - 1)}
                disabled={!hasPrevious}
                aria-label="Previous report"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#102233]/80 text-[#EFF5FA] transition-colors hover:border-[#2EC4B6]/50 hover:bg-[#152D42] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex(currentIndex + 1)}
                disabled={!hasNext}
                aria-label="Next report"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#102233]/80 text-[#EFF5FA] transition-colors hover:border-[#2EC4B6]/50 hover:bg-[#152D42] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Overall Result Summary Banner */}
      <section
        aria-label="Overall report summary"
        className="lab-glass flex flex-col gap-3 rounded-2xl px-5 py-5 sm:flex-row sm:items-center sm:gap-5 sm:px-8"
      >
        <div className="shrink-0">
          <OverallPill status={evaluation.overall} size="lg" surface="dark" />
        </div>
        <p className="text-base font-medium leading-relaxed text-[#EFF5FA]">
          {evaluation.overall_reason}
        </p>
      </section>

      {/* Plain-language AI Explanation */}
      <ReportExplanation
        report={report}
        evaluation={evaluation}
        reportKey={reportKey}
        language={language}
        onLanguageChange={setLanguage}
        explanations={explanations}
        onSaveExplanation={handleSaveExplanation}
      />

      {/* Main Clinical Lab Report Sheet — intentionally high-contrast white card for easy reading & printing */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl shadow-black/30">
        {/* Report Letterhead & Patient Metadata */}
        <header className="border-b border-slate-200 bg-slate-50/60 px-5 py-6 sm:px-8 sm:py-7">
          <p className="text-sm font-semibold text-teal-800">
            {report.lab || 'Clinical Laboratory Report'}
          </p>
          <h1
            id="report-panel-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            {report.panel || 'Laboratory Report'}
          </h1>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-slate-200 pt-5 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <dt className="text-sm font-medium text-slate-500">Patient</dt>
              <dd className="mt-1 text-base font-semibold text-slate-900">
                {report.patient_name}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-slate-500">Age / Sex</dt>
              <dd className="mt-1 text-base text-slate-900 tabular-nums">
                {formatAgeSex(report.age, report.sex)}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-slate-500">Report ID</dt>
              <dd className="mt-1 font-mono text-base font-medium text-slate-900 tabular-nums">
                {report.report_id}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-slate-500">
                Collected on
              </dt>
              <dd className="mt-1 font-mono text-base text-slate-900 tabular-nums">
                {report.collected_on || '—'}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-slate-500">Overall</dt>
              <dd className="mt-1 text-base font-medium text-slate-900">
                {evaluation.overall}
              </dd>
            </div>
          </dl>
        </header>

        {/* Quantitative / Chemistry / Hematology Tests Table */}
        {(hasTests || !culture) && (
          <section aria-labelledby="test-results-heading">
            <div className="flex items-baseline justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-8">
              <h2
                id="test-results-heading"
                className="text-lg font-semibold text-slate-900"
              >
                Test Results
              </h2>
              {hasTests && (
                <span className="text-sm text-slate-500 tabular-nums">
                  {tests.length} {tests.length === 1 ? 'test' : 'tests'}
                </span>
              )}
            </div>

            {!hasTests ? (
              <p className="px-5 py-8 text-base text-slate-600 sm:px-8">
                No individual test measurements are recorded in this report.
              </p>
            ) : (
              <>
                {/* Desktop & tablet clinical table */}
                <div className="hidden sm:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/40 text-sm font-semibold text-slate-600">
                        <th scope="col" className="py-3.5 pl-8 pr-4">
                          Test
                        </th>
                        <th scope="col" className="px-4 py-3.5 text-right">
                          Result
                        </th>
                        <th scope="col" className="px-4 py-3.5">
                          Unit
                        </th>
                        <th scope="col" className="py-3.5 pl-4 pr-8 text-right">
                          Reference range
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {tests.map((row, idx) => {
                        const formattedValue = formatTestValue(row.value);
                        const referenceRange = formatReferenceRange(
                          row.ref_low,
                          row.ref_high
                        );
                        const evaluated = evaluation.test_statuses[idx];
                        const status: TestStatus =
                          evaluated?.status ?? 'Not checked';
                        const cellStyle = getResultCellStyle(status);
                        const statusLabel =
                          formatStatusLabelWithIssue(evaluated);
                        const inlineContext = getInlineRangeContext(
                          row.test,
                          status,
                          language
                        );

                        return (
                          <Fragment key={`${row.test}-${idx}`}>
                            <tr
                              className={`hover:bg-slate-50/40 ${
                                inlineContext
                                  ? 'border-t border-slate-200 first:border-t-0'
                                  : 'border-b border-slate-200 last:border-b-0'
                              }`}
                            >
                              <td className="py-4 pl-8 pr-4 align-middle">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                  <span className="text-base font-medium text-slate-900">
                                    {row.test}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveInfoTestName(row.test)
                                    }
                                    className="inline-flex min-h-[36px] items-center gap-1 text-sm font-medium text-teal-800 transition-colors hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
                                  >
                                    <Info
                                      className="h-3.5 w-3.5 shrink-0"
                                      aria-hidden="true"
                                    />
                                    <span>What is this test?</span>
                                  </button>
                                </div>
                              </td>
                              <td
                                className={`px-4 py-4 text-right align-middle whitespace-nowrap ${cellStyle.cellBg}`}
                              >
                                <div className="flex flex-col items-end gap-0.5">
                                  {formattedValue.isMissing ? (
                                    <span className="text-base italic text-slate-500">
                                      {formattedValue.text}
                                    </span>
                                  ) : (
                                    <span
                                      className={`font-mono text-base tabular-nums ${cellStyle.valueText}`}
                                    >
                                      {formattedValue.text}
                                    </span>
                                  )}
                                  <span
                                    className={`text-xs tracking-wide ${cellStyle.statusText}`}
                                  >
                                    {statusLabel}
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-4 align-middle text-base text-slate-600 whitespace-nowrap">
                                {row.unit || '—'}
                              </td>
                              <td className="py-4 pl-4 pr-8 text-right align-middle font-mono text-base text-slate-700 tabular-nums whitespace-nowrap">
                                {referenceRange}
                              </td>
                            </tr>

                            {inlineContext && (
                              <tr className="border-b border-slate-200 bg-slate-50/50 last:border-b-0">
                                <td colSpan={4} className="px-8 py-3">
                                  <p className="max-w-3xl text-sm leading-relaxed text-slate-700">
                                    {inlineContext}
                                  </p>
                                </td>
                              </tr>
                            )}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile readable clinical list */}
                <ul className="divide-y divide-slate-200 sm:hidden">
                  {tests.map((row, idx) => {
                    const formattedValue = formatTestValue(row.value);
                    const referenceRange = formatReferenceRange(
                      row.ref_low,
                      row.ref_high
                    );
                    const evaluated = evaluation.test_statuses[idx];
                    const status: TestStatus =
                      evaluated?.status ?? 'Not checked';
                    const cellStyle = getResultCellStyle(status);
                    const statusLabel = formatStatusLabelWithIssue(evaluated);
                    const inlineContext = getInlineRangeContext(
                      row.test,
                      status,
                      language
                    );

                    return (
                      <li
                        key={`${row.test}-${idx}`}
                        className="space-y-2.5 px-5 py-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <span className="block pt-0.5 text-base font-semibold text-slate-900">
                              {row.test}
                            </span>
                            <button
                              type="button"
                              onClick={() => setActiveInfoTestName(row.test)}
                              className="mt-1 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-teal-800 hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
                            >
                              <Info
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>What is this test?</span>
                            </button>
                          </div>

                          <div
                            className={`shrink-0 rounded-lg px-3 py-1.5 text-right ${cellStyle.cellBg}`}
                          >
                            {formattedValue.isMissing ? (
                              <span className="block text-base italic text-slate-500">
                                {formattedValue.text}
                              </span>
                            ) : (
                              <span
                                className={`block font-mono text-lg tabular-nums ${cellStyle.valueText}`}
                              >
                                {formattedValue.text}
                              </span>
                            )}
                            <span
                              className={`block text-xs tracking-wide ${cellStyle.statusText}`}
                            >
                              {statusLabel}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-slate-600">
                          <span>
                            Unit:{' '}
                            <span className="text-slate-800">
                              {row.unit || '—'}
                            </span>
                          </span>
                          <span>
                            Reference range:{' '}
                            <span className="font-mono text-slate-800 tabular-nums">
                              {referenceRange}
                            </span>
                          </span>
                        </div>

                        {inlineContext && (
                          <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                            <p className="text-sm leading-relaxed text-slate-700">
                              {inlineContext}
                            </p>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </section>
        )}

        {/* Microbiology / Culture Section */}
        {culture && organismInfo && (
          <section
            aria-labelledby="culture-heading"
            className={hasTests ? 'border-t border-slate-200' : undefined}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-8">
              <h2
                id="culture-heading"
                className="text-lg font-semibold text-slate-900"
              >
                Culture Report
              </h2>
              <button
                type="button"
                onClick={() =>
                  setActiveInfoTestName('Urine culture & sensitivity')
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-teal-800 transition-colors hover:text-teal-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 whitespace-nowrap"
              >
                <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>What is this test?</span>
              </button>
            </div>

            <dl className="grid grid-cols-1 gap-5 border-b border-slate-200 bg-slate-50/40 px-5 py-5 sm:grid-cols-3 sm:px-8">
              <div>
                <dt className="text-sm font-medium text-slate-500">Specimen</dt>
                <dd className="mt-1 text-base font-medium text-slate-900">
                  {culture.specimen || '—'}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-slate-500">Organism</dt>
                <dd
                  className={`mt-1 text-base font-semibold ${
                    organismInfo.isNoGrowth
                      ? 'text-teal-800'
                      : 'italic text-slate-900'
                  }`}
                >
                  {organismInfo.text}
                </dd>
              </div>

              <div>
                <dt className="text-sm font-medium text-slate-500">
                  Colony count
                </dt>
                <dd className="mt-1 font-mono text-base text-slate-900 tabular-nums">
                  {culture.colony_count !== null &&
                  culture.colony_count !== undefined &&
                  culture.colony_count !== ''
                    ? String(culture.colony_count)
                    : '—'}
                </dd>
              </div>
            </dl>

            <div className="px-5 py-5 sm:px-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-base font-semibold text-slate-900">
                  Antibiotic Sensitivity
                </h3>
                <p className="text-sm text-slate-500">
                  S = Susceptible · I = Intermediate · R = Resistant
                </p>
              </div>

              {sensitivityRows.length === 0 ? (
                <p className="mt-4 text-base text-slate-600">
                  {organismInfo.isNoGrowth
                    ? 'No antibiotic sensitivity testing performed (no growth).'
                    : 'No antibiotic sensitivity results recorded.'}
                </p>
              ) : (
                <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50/70 text-sm font-semibold text-slate-600">
                        <th scope="col" className="px-4 py-3 sm:px-5">
                          Antibiotic
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right sm:px-5"
                        >
                          Result (S / I / R)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {sensitivityRows.map((entry, idx) => {
                        const info = describeSensitivityCode(entry.result);
                        const codeColor =
                          info.code === 'S'
                            ? 'text-teal-800'
                            : info.code === 'I'
                              ? 'text-slate-700'
                              : 'text-slate-900';

                        return (
                          <tr
                            key={`${entry.antibiotic}-${idx}`}
                            className="hover:bg-slate-50/50"
                          >
                            <td className="px-4 py-3.5 text-base font-medium text-slate-900 sm:px-5">
                              {entry.antibiotic}
                            </td>
                            <td className="px-4 py-3.5 text-right whitespace-nowrap sm:px-5">
                              <span
                                className={`font-mono text-base font-semibold ${codeColor}`}
                              >
                                {info.code}
                              </span>
                              <span
                                aria-hidden="true"
                                className="mx-2 text-slate-300"
                              >
                                ·
                              </span>
                              <span className="text-sm text-slate-600 sm:text-base">
                                {info.label}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* General Lifestyle Tips (Static + Safety Gated) */}
      <LifestyleTipsSection
        report={report}
        evaluation={evaluation}
        reportKey={`${currentIndex}-${report.report_id}`}
      />

      {activeInfoTestName !== null && (
        <TestInfoModal
          testName={activeInfoTestName}
          info={activeInfoEntry}
          language={language}
          onLanguageChange={setLanguage}
          onClose={() => setActiveInfoTestName(null)}
        />
      )}
    </article>
  );
}
