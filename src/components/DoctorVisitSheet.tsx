import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, Printer, X } from 'lucide-react';
import {
  buildDoctorVisitSummary,
  formatDoctorVisitPlainText,
} from '../doctorVisitSheet';
import type { ReportRuleResult, TestStatus } from '../rules';
import type { LabReport } from '../types/labReport';
import { OverallPill } from './OverallPill';

interface DoctorVisitSheetProps {
  report: LabReport;
  evaluation: ReportRuleResult;
  aiExplanation: string | null;
  onBack: () => void;
}

function getStatusTextClass(status: TestStatus): string {
  switch (status) {
    case 'CRITICAL_LOW':
    case 'CRITICAL_HIGH':
      return 'font-bold text-red-800';
    case 'LOW':
    case 'HIGH':
      return 'font-semibold text-amber-900';
    case 'Not checked':
      return 'font-medium text-slate-600';
    case 'Normal':
    default:
      return 'font-medium text-slate-700';
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy for restricted iframe contexts
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function DoctorVisitSheet({
  report,
  evaluation,
  aiExplanation,
  onBack,
}: DoctorVisitSheetProps) {
  // Never pre-fill patient name — only included if user explicitly types one.
  const [optionalPatientName, setOptionalPatientName] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>(
    'idle'
  );

  useEffect(() => {
    if (copyStatus === 'idle') {
      return;
    }
    const timer = window.setTimeout(() => setCopyStatus('idle'), 2800);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const summary = useMemo(
    () =>
      buildDoctorVisitSummary(report, evaluation, {
        optionalPatientName,
        aiExplanation,
      }),
    [report, evaluation, optionalPatientName, aiExplanation]
  );

  const plainText = useMemo(
    () => formatDoctorVisitPlainText(summary),
    [summary]
  );

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(plainText);
    setCopyStatus(ok ? 'copied' : 'failed');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-5 print:space-y-0">
      {/* Screen-only toolbar — hidden when printing */}
      <div className="space-y-4 print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 -ml-2 text-base font-semibold text-[#5ED8CD] transition-colors hover:bg-[#2EC4B6]/10 hover:text-[#9DF0E7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to report</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/45 bg-[#102233]/80 px-4 py-2 text-sm font-semibold text-[#EFF5FA] transition-colors hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:text-base"
            >
              {copyStatus === 'copied' ? (
                <>
                  <Check
                    className="h-4 w-4 shrink-0 text-[#2EC4B6]"
                    aria-hidden="true"
                  />
                  <span>Copied for WhatsApp</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-4 w-4 shrink-0 text-[#2EC4B6]"
                    aria-hidden="true"
                  />
                  <span>Copy as text</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-4 py-2 text-sm font-semibold text-[#07131C] transition-colors hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:text-base"
            >
              <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>

        {/* Copy status announcement */}
        {copyStatus === 'failed' && (
          <p
            role="alert"
            className="rounded-lg border border-white/15 bg-[#102233]/80 px-4 py-2.5 text-sm text-[#EFF5FA]"
          >
            Could not access the clipboard automatically. You can print or save
            this sheet as PDF instead.
          </p>
        )}

        {/* Optional patient name input — hidden when printing */}
        <div className="lab-glass rounded-xl px-4 py-4 sm:px-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <label
                htmlFor="doctor-sheet-patient-name"
                className="block text-sm font-semibold text-[#F3F8FC]"
              >
                Patient name (optional)
              </label>
              <p className="mt-0.5 text-sm text-[#9BB0C4]">
                Left blank by default for privacy. Type a name only if you want
                it on the printed or copied sheet.
              </p>
            </div>

            <div className="relative w-full sm:w-64 shrink-0">
              <input
                id="doctor-sheet-patient-name"
                type="text"
                value={optionalPatientName}
                onChange={(event) => setOptionalPatientName(event.target.value)}
                placeholder="Leave blank to omit"
                maxLength={80}
                className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0B1620]/85 px-3.5 py-2 pr-9 text-base text-[#F3F8FC] placeholder:text-[#7E96AA] focus:border-[#2EC4B6] focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]/25"
              />
              {optionalPatientName.length > 0 && (
                <button
                  type="button"
                  onClick={() => setOptionalPatientName('')}
                  aria-label="Clear patient name"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-md text-[#9BB0C4] hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Printable One-Page A4 Sheet — crisp light high-contrast paper card */}
      <article
        aria-labelledby="doctor-sheet-title"
        className="doctor-sheet-page mx-auto w-full max-w-[210mm] rounded-2xl border border-slate-200 bg-white px-5 py-6 text-slate-900 shadow-2xl shadow-black/35 sm:px-9 sm:py-8 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none"
      >
        {/* Sheet Title & Metadata */}
        <header className="border-b border-slate-200 pb-4 print:pb-3">
          <h1
            id="doctor-sheet-title"
            className="font-serif text-2xl font-medium tracking-tight text-slate-900 sm:text-[1.75rem] print:text-xl"
          >
            {summary.title}
          </h1>

          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 print:mt-3 print:grid-cols-4 print:gap-y-2">
            {summary.patientName && (
              <div>
                <dt className="text-xs font-medium text-slate-500">Patient</dt>
                <dd className="mt-0.5 text-base font-semibold text-slate-900 print:text-sm">
                  {summary.patientName}
                </dd>
              </div>
            )}

            <div>
              <dt className="text-xs font-medium text-slate-500">Panel</dt>
              <dd className="mt-0.5 text-base font-semibold text-slate-900 print:text-sm">
                {summary.panel}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">
                Collected date
              </dt>
              <dd className="mt-0.5 font-mono text-base text-slate-900 tabular-nums print:text-sm">
                {summary.collectedOn}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-slate-500">Age / Sex</dt>
              <dd className="mt-0.5 text-base text-slate-900 tabular-nums print:text-sm">
                {summary.ageSex}
              </dd>
            </div>
          </dl>
        </header>

        {/* Overall Result & Code-Written Reason */}
        <section
          aria-label="Overall result"
          className="mt-5 rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3.5 print:mt-4 print:px-3.5 print:py-2.5"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4 print:flex-row print:items-center">
            <div className="shrink-0">
              <OverallPill status={summary.overall} size="lg" surface="light" />
            </div>
            <p className="text-base font-medium leading-snug text-slate-900 print:text-sm">
              {summary.overallReason}
            </p>
          </div>
        </section>

        {/* Out-of-Range / Not Checked Values Table */}
        {summary.hasNumericTests && (
          <section
            aria-labelledby="doctor-sheet-flagged-heading"
            className="mt-6 print:mt-4"
          >
            <h2
              id="doctor-sheet-flagged-heading"
              className="text-base font-bold text-slate-900 print:text-sm"
            >
              Values outside range or not checked
            </h2>

            {summary.flaggedRows.length === 0 ? (
              <p className="mt-2 text-base text-slate-700 print:text-sm">
                All numeric test values in this report are within the lab’s
                reference range.
              </p>
            ) : (
              <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 print:mt-2 print:overflow-visible">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                      <th scope="col" className="px-3.5 py-2.5 print:py-1.5">
                        Test
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-2.5 text-right print:py-1.5"
                      >
                        Value
                      </th>
                      <th scope="col" className="px-3 py-2.5 print:py-1.5">
                        Unit
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-2.5 text-right print:py-1.5"
                      >
                        Lab range
                      </th>
                      <th
                        scope="col"
                        className="px-3.5 py-2.5 text-right print:py-1.5"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm print:text-xs">
                    {summary.flaggedRows.map((row, idx) => (
                      <tr key={`${row.test}-${idx}`}>
                        <td className="px-3.5 py-2.5 font-medium text-slate-900 print:py-1.5">
                          {row.test}
                        </td>
                        <td className="px-3 py-2.5 text-right whitespace-nowrap print:py-1.5">
                          {row.isMissingValue ? (
                            <span className="italic text-slate-500">
                              {row.valueText}
                            </span>
                          ) : (
                            <span className="font-mono font-semibold text-slate-900 tabular-nums">
                              {row.valueText}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-slate-600 whitespace-nowrap print:py-1.5">
                          {row.unit}
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-slate-700 tabular-nums whitespace-nowrap print:py-1.5">
                          {row.range}
                        </td>
                        <td
                          className={`px-3.5 py-2.5 text-right whitespace-nowrap print:py-1.5 ${getStatusTextClass(row.status)}`}
                        >
                          {row.statusLabel}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* Culture Summary (when present) */}
        {summary.culture && (
          <section
            aria-labelledby="doctor-sheet-culture-heading"
            className="mt-6 print:mt-4"
          >
            <h2
              id="doctor-sheet-culture-heading"
              className="text-base font-bold text-slate-900 print:text-sm"
            >
              Culture report
            </h2>

            <dl className="mt-2.5 grid grid-cols-1 gap-4 rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-3.5 sm:grid-cols-2 print:mt-2 print:grid-cols-2 print:py-2.5">
              <div>
                <dt className="text-xs font-medium text-slate-500">Organism</dt>
                <dd
                  className={`mt-0.5 text-base font-semibold print:text-sm ${
                    summary.culture.isNoGrowth
                      ? 'text-teal-800'
                      : 'italic text-slate-900'
                  }`}
                >
                  {summary.culture.organism}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Resistant antibiotics
                </dt>
                <dd className="mt-0.5 text-base font-medium text-slate-900 print:text-sm">
                  {summary.culture.resistantAntibiotics.length > 0
                    ? summary.culture.resistantAntibiotics.join(', ')
                    : 'None'}
                </dd>
              </div>
            </dl>
          </section>
        )}

        {/* Questions to Ask My Doctor */}
        <section
          aria-labelledby="doctor-sheet-questions-heading"
          className="mt-6 print:mt-4"
        >
          <h2
            id="doctor-sheet-questions-heading"
            className="text-base font-bold text-slate-900 print:text-sm"
          >
            Questions to ask my doctor
          </h2>

          <ol className="mt-2.5 list-decimal space-y-2 pl-5 text-base leading-relaxed text-slate-800 print:mt-2 print:space-y-1.5 print:text-sm">
            {summary.questions.map((question, idx) => (
              <li key={idx} className="pl-1">
                {question}
              </li>
            ))}
          </ol>
        </section>

        {/* Sheet Footer */}
        <footer className="mt-7 border-t border-slate-200 pt-3.5 print:mt-5 print:pt-2.5">
          <p className="text-xs font-medium text-slate-500">{summary.footer}</p>
        </footer>
      </article>
    </div>
  );
}
