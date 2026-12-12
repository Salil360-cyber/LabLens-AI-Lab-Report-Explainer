import { useMemo, useState, type DragEvent } from 'react';
import {
  AlertCircle,
  Camera,
  ChevronRight,
  Download,
  FileUp,
  FlaskConical,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { formatAgeSex, type LabReport } from '../types/labReport';
import { buildReportsCsv, type ReportRuleResult } from '../rules';
import { OverallPill } from './OverallPill';

interface ReportsListProps {
  reports: LabReport[];
  evaluations: ReportRuleResult[];
  fileName: string | null;
  uploadError: string | null;
  onDismissError: () => void;
  onTriggerUpload: () => void;
  onOpenScan: () => void;
  onTrySampleReport?: () => void;
  onFileDropped: (file: File) => void;
  onClearReports: () => void;
  onSelectReport: (index: number) => void;
}

export function ReportsList({
  reports,
  evaluations,
  fileName,
  uploadError,
  onDismissError,
  onTriggerUpload,
  onOpenScan,
  onTrySampleReport,
  onFileDropped,
  onClearReports,
  onSelectReport,
}: ReportsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return reports
      .map((report, index) => ({ report, index }))
      .filter(({ report }) => {
        if (!query) {
          return true;
        }
        return (
          report.report_id.toLowerCase().includes(query) ||
          report.patient_name.toLowerCase().includes(query) ||
          (report.panel ?? '').toLowerCase().includes(query) ||
          (report.lab ?? '').toLowerCase().includes(query)
        );
      });
  }, [reports, searchQuery]);

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileDropped(file);
    }
  };

  const handleExportCsv = () => {
    const csvContent = buildReportsCsv(reports, evaluations);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'lablens_reports.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="reports-heading" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1
            id="reports-heading"
            className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
          >
            Reports
          </h1>
          <p className="mt-1 text-base text-[#9BB0C4]">
            {reports.length > 0 ? (
              <span className="tabular-nums">
                {reports.length}{' '}
                {reports.length === 1 ? 'report' : 'reports'} loaded
                {fileName ? ` · ${fileName}` : ''}
              </span>
            ) : (
              'Upload a fictional JSON file, scan a photo, or load the built-in sample reports.'
            )}
          </p>
        </div>

        {reports.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/45 bg-[#102233]/75 px-4 py-2 text-sm font-semibold text-[#EFF5FA] transition-colors hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0"
            >
              <Download
                className="h-4 w-4 shrink-0 text-[#2EC4B6]"
                aria-hidden="true"
              />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={onClearReports}
              className="min-h-[44px] rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-[#CFE0EE] transition-colors hover:border-white/25 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0"
            >
              Clear list
            </button>
          </div>
        )}
      </div>

      {uploadError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-4 rounded-xl border border-red-400/45 bg-red-950/60 px-4 py-4 text-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <div>
              <p className="text-base font-semibold text-red-50">
                Unable to load reports file
              </p>
              <p className="mt-1 text-sm leading-relaxed text-red-200 sm:text-base">
                {uploadError}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onDismissError}
            aria-label="Dismiss error"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-red-200 transition-colors hover:bg-red-900/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}

      {reports.length === 0 ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`lab-glass rounded-2xl border-dashed px-6 py-12 text-center transition-colors sm:px-10 sm:py-16 ${
            isDragging
              ? 'border-[#2EC4B6] bg-[#143040]/80'
              : 'border-white/20'
          }`}
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#2EC4B6]/30 bg-[#2EC4B6]/10 text-[#2EC4B6]">
            <FileUp className="h-6 w-6" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-serif text-2xl font-medium text-[#F3F8FC]">
            Upload a lab reports JSON file
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-[#B6C7D6]">
            Choose a JSON file containing an array of fictional lab reports (for
            example,{' '}
            <span className="font-mono text-sm text-[#9DF0E7]">
              all_reports.json
            </span>
            ), drag and drop it here, or explore the built-in demo dataset.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={onTriggerUpload}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-6 py-3 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
            >
              <Upload className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Choose JSON file</span>
            </button>

            <button
              type="button"
              onClick={onOpenScan}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#2EC4B6]/45 bg-[#102233]/80 px-6 py-3 text-base font-semibold text-[#EFF5FA] transition-colors duration-150 hover:border-[#2EC4B6] hover:bg-[#152D42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
            >
              <Camera
                className="h-5 w-5 shrink-0 text-[#2EC4B6]"
                aria-hidden="true"
              />
              <span>Scan a photo</span>
            </button>

            {onTrySampleReport && (
              <button
                type="button"
                onClick={onTrySampleReport}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-[#CFE0EE] transition-colors duration-150 hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap sm:w-auto"
              >
                <FlaskConical
                  className="h-5 w-5 shrink-0 text-[#2EC4B6]"
                  aria-hidden="true"
                />
                <span>Try sample report (R05)</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.length > 3 && (
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8DA4B8]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Filter by patient, report ID, or panel"
                aria-label="Filter reports"
                className="min-h-[44px] w-full rounded-lg border border-white/15 bg-[#0F1E2C]/90 py-2.5 pl-10 pr-4 text-base text-[#F3F8FC] placeholder:text-[#7E96AA] transition-colors focus:border-[#2EC4B6] focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]/25"
              />
            </div>
          )}

          {filteredEntries.length === 0 ? (
            <div className="lab-glass rounded-xl px-6 py-10 text-center">
              <p className="text-base font-medium text-[#EFF5FA]">
                No reports match “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 min-h-[44px] px-4 py-2 text-sm font-semibold text-[#2EC4B6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <>
              {/* Desktop & tablet structured table */}
              <div className="lab-glass hidden overflow-hidden rounded-2xl md:block">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#0B1620]/50 text-sm font-semibold text-[#9BB0C4]">
                      <th scope="col" className="px-5 py-3.5">
                        Report ID
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Patient
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Age / Sex
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Panel
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Overall
                      </th>
                      <th scope="col" className="w-12 px-4 py-3.5">
                        <span className="sr-only">Open report</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredEntries.map(({ report, index }) => {
                      const evaluation = evaluations[index];
                      return (
                        <tr
                          key={`${report.report_id}-${index}`}
                          onClick={() => onSelectReport(index)}
                          className="group cursor-pointer transition-colors duration-150 hover:bg-[#2EC4B6]/[0.07]"
                        >
                          <td className="px-5 py-4 align-middle">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                onSelectReport(index);
                              }}
                              className="min-h-[40px] text-left font-mono text-base font-medium text-[#5ED8CD] tabular-nums group-hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                            >
                              {report.report_id}
                            </button>
                          </td>
                          <td className="px-5 py-4 align-middle text-base font-semibold text-[#F3F8FC]">
                            {report.patient_name}
                          </td>
                          <td className="px-5 py-4 align-middle text-base text-[#B6C7D6] tabular-nums whitespace-nowrap">
                            {formatAgeSex(report.age, report.sex)}
                          </td>
                          <td className="px-5 py-4 align-middle text-base text-[#DCE8F2]">
                            {report.panel || '—'}
                          </td>
                          <td className="px-5 py-4 align-middle whitespace-nowrap">
                            <OverallPill
                              status={evaluation.overall}
                              surface="dark"
                            />
                          </td>
                          <td className="px-4 py-4 text-right align-middle">
                            <ChevronRight
                              className="ml-auto h-5 w-5 text-[#7E96AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#2EC4B6]"
                              aria-hidden="true"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile touch-friendly list */}
              <ul className="lab-glass divide-y divide-white/10 overflow-hidden rounded-2xl md:hidden">
                {filteredEntries.map(({ report, index }) => {
                  const evaluation = evaluations[index];
                  return (
                    <li key={`${report.report_id}-${index}`}>
                      <button
                        type="button"
                        onClick={() => onSelectReport(index)}
                        className="flex min-h-[76px] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 hover:bg-[#2EC4B6]/[0.07] active:bg-[#2EC4B6]/[0.12] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2EC4B6]"
                      >
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-lg font-semibold text-[#F3F8FC]">
                              {report.patient_name}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-white/25"
                            >
                              ·
                            </span>
                            <span className="text-sm font-medium text-[#9BB0C4] tabular-nums">
                              {formatAgeSex(report.age, report.sex)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#B6C7D6]">
                            <span className="font-mono font-medium text-[#5ED8CD] tabular-nums">
                              {report.report_id}
                            </span>
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                            <span className="text-base text-[#DCE8F2]">
                              {report.panel || '—'}
                            </span>
                          </div>

                          <div className="pt-0.5">
                            <OverallPill
                              status={evaluation.overall}
                              surface="dark"
                            />
                          </div>
                        </div>

                        <ChevronRight
                          className="h-5 w-5 shrink-0 text-[#7E96AA]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}
    </section>
  );
}
