import { ChevronRight, FileUp, Upload } from 'lucide-react';
import type { SummaryMetrics } from '../rules';

interface SummaryScreenProps {
  summary: SummaryMetrics;
  fileName: string | null;
  onTriggerUpload: () => void;
  onSelectReport: (index: number) => void;
}

export function SummaryScreen({
  summary,
  fileName,
  onTriggerUpload,
  onSelectReport,
}: SummaryScreenProps) {
  const maxOutsideCount =
    summary.outside_range_by_test.length > 0
      ? summary.outside_range_by_test[0].count
      : 0;

  const countCards = [
    {
      label: 'Urgent',
      sublabel: 'Contact doctor today',
      count: summary.counts.urgent,
      tone: summary.counts.urgent > 0 ? ('critical' as const) : ('neutral' as const),
    },
    {
      label: 'Check report',
      sublabel: 'Missing or unit issue',
      count: summary.counts.check_report,
      tone: 'neutral' as const,
    },
    {
      label: 'Discuss with doctor',
      sublabel: 'Out of range or growth',
      count: summary.counts.discuss_with_doctor,
      tone:
        summary.counts.discuss_with_doctor > 0
          ? ('abnormal' as const)
          : ('neutral' as const),
    },
    {
      label: 'All within range',
      sublabel: 'No issues detected',
      count: summary.counts.all_within_range,
      tone: 'teal' as const,
    },
  ];

  return (
    <section aria-labelledby="summary-heading" className="space-y-8">
      <div>
        <h1
          id="summary-heading"
          className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
        >
          Summary
        </h1>
        <p className="mt-1 text-base text-[#9BB0C4]">
          {summary.total_reports > 0 ? (
            <span className="tabular-nums">
              Overview across {summary.total_reports}{' '}
              {summary.total_reports === 1 ? 'report' : 'reports'}
              {fileName ? ` · ${fileName}` : ''}
            </span>
          ) : (
            'Upload a fictional reports JSON file to view rule-engine counts and urgent alerts.'
          )}
        </p>
      </div>

      {summary.total_reports === 0 ? (
        <div className="lab-glass rounded-2xl border-dashed border-white/20 px-6 py-12 text-center sm:px-10 sm:py-16">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 text-[#2EC4B6]">
            <FileUp className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-serif text-2xl font-medium text-[#F3F8FC]">
            No reports loaded yet
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-base leading-relaxed text-[#B6C7D6]">
            Upload a JSON file containing fictional lab reports to see overall
            category counts, out-of-range test frequencies, and urgent findings.
          </p>
          <div className="mt-7">
            <button
              type="button"
              onClick={onTriggerUpload}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-6 py-3 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Choose JSON file</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Four Count Cards */}
          <div
            aria-label="Report counts by overall category"
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {countCards.map((card) => {
              const borderClass =
                card.tone === 'critical'
                  ? 'border-red-400/45 bg-red-950/35'
                  : card.tone === 'abnormal'
                    ? 'border-amber-400/35 bg-amber-950/20'
                    : card.tone === 'teal'
                      ? 'border-[#2EC4B6]/30 bg-[#102536]/80'
                      : 'border-white/12 bg-[#102131]/80';

              const countColor =
                card.tone === 'critical'
                  ? 'text-red-200'
                  : card.tone === 'abnormal'
                    ? 'text-amber-200'
                    : card.tone === 'teal'
                      ? 'text-[#5ED8CD]'
                      : 'text-[#F3F8FC]';

              return (
                <div
                  key={card.label}
                  className={`rounded-2xl border p-5 backdrop-blur-md ${borderClass}`}
                >
                  <p className="text-sm font-semibold text-[#DCE8F2]">
                    {card.label}
                  </p>
                  <p
                    className={`mt-2 font-mono text-3xl font-bold tabular-nums sm:text-4xl ${countColor}`}
                  >
                    {card.count}
                  </p>
                  <p className="mt-1.5 text-sm text-[#9BB0C4]">
                    {card.sublabel}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bar Chart: Tests Outside Range */}
          <section
            aria-labelledby="outside-range-chart-heading"
            className="lab-glass rounded-2xl p-5 sm:p-8"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2
                id="outside-range-chart-heading"
                className="font-serif text-xl font-medium text-[#F3F8FC] sm:text-2xl"
              >
                Tests outside reference range
              </h2>
              <p className="text-sm text-[#9BB0C4]">
                Sorted from most frequent to least frequent
              </p>
            </div>

            {summary.outside_range_by_test.length === 0 ? (
              <p className="mt-5 text-base text-[#B6C7D6]">
                No tests are outside the reference range across the loaded
                reports.
              </p>
            ) : (
              <ul
                aria-label="Bar chart of tests outside range"
                className="mt-6 space-y-4"
              >
                {summary.outside_range_by_test.map((item) => {
                  const widthPercent =
                    maxOutsideCount > 0
                      ? Math.max((item.count / maxOutsideCount) * 100, 4)
                      : 0;

                  return (
                    <li key={item.test} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-base font-medium text-[#EFF5FA]">
                          {item.test}
                        </span>
                        <span className="shrink-0 font-mono text-base font-semibold text-[#5ED8CD] tabular-nums">
                          {item.count}
                        </span>
                      </div>
                      <div
                        className="h-3 w-full overflow-hidden rounded-sm bg-white/10"
                        role="img"
                        aria-label={`${item.test}: ${item.count} ${
                          item.count === 1 ? 'report' : 'reports'
                        } outside range`}
                      >
                        <div
                          className="h-full rounded-sm bg-[#2EC4B6] transition-transform duration-150"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Urgent Reports List */}
          <section
            aria-labelledby="urgent-reports-heading"
            className="lab-glass overflow-hidden rounded-2xl"
          >
            <div className="flex items-baseline justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8">
              <h2
                id="urgent-reports-heading"
                className="font-serif text-xl font-medium text-[#F3F8FC] sm:text-2xl"
              >
                Urgent reports
              </h2>
              <span className="text-sm text-[#9BB0C4] tabular-nums">
                {summary.urgent_reports.length}{' '}
                {summary.urgent_reports.length === 1 ? 'report' : 'reports'}
              </span>
            </div>

            {summary.urgent_reports.length === 0 ? (
              <p className="px-5 py-8 text-base text-[#B6C7D6] sm:px-8">
                No urgent reports with critical values found.
              </p>
            ) : (
              <ul className="divide-y divide-white/10">
                {summary.urgent_reports.map((item) => (
                  <li key={`${item.report_id}-${item.reportIndex}`}>
                    <button
                      type="button"
                      onClick={() => onSelectReport(item.reportIndex)}
                      className="flex min-h-[76px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#2EC4B6]/[0.07] active:bg-[#2EC4B6]/[0.12] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2EC4B6] sm:px-8"
                    >
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <span className="font-mono text-base font-semibold text-[#5ED8CD] tabular-nums">
                            {item.report_id}
                          </span>
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                          <span className="text-base font-semibold text-[#F3F8FC]">
                            {item.patient_name}
                          </span>
                          {item.panel && (
                            <>
                              <span
                                aria-hidden="true"
                                className="text-white/25"
                              >
                                ·
                              </span>
                              <span className="text-sm text-[#9BB0C4]">
                                {item.panel}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="space-y-1">
                          {item.critical_findings.map((finding, idx) => (
                            <p
                              key={`${finding.test}-${idx}`}
                              className="text-base text-[#DCE8F2]"
                            >
                              <span className="font-medium text-[#F3F8FC]">
                                {finding.test}:
                              </span>{' '}
                              <span className="font-mono font-bold text-red-200 tabular-nums">
                                {finding.value}
                              </span>
                              {finding.unit ? (
                                <span className="ml-1 text-sm text-[#9BB0C4]">
                                  {finding.unit}
                                </span>
                              ) : null}
                              <span
                                aria-hidden="true"
                                className="mx-2 text-white/25"
                              >
                                ·
                              </span>
                              <span className="text-sm font-semibold text-red-300">
                                {finding.status === 'CRITICAL_HIGH'
                                  ? 'CRITICAL HIGH'
                                  : 'CRITICAL LOW'}
                              </span>
                            </p>
                          ))}
                        </div>
                      </div>

                      <ChevronRight
                        className="h-5 w-5 shrink-0 text-[#7E96AA]"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </section>
  );
}
