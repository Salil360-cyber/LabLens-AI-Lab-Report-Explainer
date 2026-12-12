import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Github } from 'lucide-react';
import { AboutScreen } from './components/AboutScreen';
import { DemoBanner } from './components/DemoBanner';
import { Header, type ActiveTab } from './components/Header';
import { LandingPage } from './components/LandingPage';
import { ReportDetail } from './components/ReportDetail';
import { ReportsList } from './components/ReportsList';
import { ScanReportScreen } from './components/ScanReportScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { WhichTestsScreen } from './components/WhichTestsScreen';
import { DEMO_REPORTS, DEMO_REPORTS_FILENAME } from './demoReports';
import {
  buildSummaryMetrics,
  evaluateReport,
  runRuleEngineSelfCheck,
  type RuleCheckResult,
} from './rules';
import { parseReportsJson, type LabReport } from './types/labReport';

const STORAGE_KEY = 'lablens_uploaded_reports_v1';

interface StoredReportsState {
  fileName: string | null;
  reports: LabReport[];
}

function tabFromPathname(pathname: string): ActiveTab {
  const clean = pathname.replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/reports':
      return 'reports';
    case '/summary':
      return 'summary';
    case '/which-tests':
      return 'which-tests';
    case '/about':
      return 'about';
    default:
      return 'home';
  }
}

function pathnameForTab(tab: ActiveTab): string {
  switch (tab) {
    case 'reports':
      return '/reports';
    case 'summary':
      return '/summary';
    case 'which-tests':
      return '/which-tests';
    case 'about':
      return '/about';
    case 'home':
    default:
      return '/';
  }
}

function syncBrowserPath(tab: ActiveTab) {
  try {
    const nextPath = pathnameForTab(tab);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ tab }, '', nextPath);
    }
  } catch {
    // Ignore history API errors in restricted sandboxed contexts
  }
}

function loadStoredReports(): StoredReportsState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { fileName: null, reports: [] };
    }
    const parsed = JSON.parse(raw) as unknown;
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      Array.isArray((parsed as StoredReportsState).reports)
    ) {
      const candidate = parsed as StoredReportsState;
      return {
        fileName:
          typeof candidate.fileName === 'string' ? candidate.fileName : null,
        reports: candidate.reports,
      };
    }
  } catch {
    // Ignore storage read errors and start cleanly
  }
  return { fileName: null, reports: [] };
}

function generateScannedReportId(existingReports: LabReport[]): string {
  const existingIds = new Set(existingReports.map((r) => r.report_id));
  let counter = 1;
  while (counter < 10000) {
    const candidate = `SCAN-${String(counter).padStart(3, '0')}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
    counter += 1;
  }
  return `SCAN-${Date.now()}`;
}

export default function App() {
  const initialData = loadStoredReports();
  const [reports, setReports] = useState<LabReport[]>(initialData.reports);
  const [fileName, setFileName] = useState<string | null>(initialData.fileName);
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    tabFromPathname(window.location.pathname)
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [checkResults, setCheckResults] = useState<RuleCheckResult[] | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const evaluations = useMemo(
    () => reports.map((report) => evaluateReport(report)),
    [reports]
  );

  const summary = useMemo(
    () => buildSummaryMetrics(reports, evaluations),
    [reports, evaluations]
  );

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(tabFromPathname(window.location.pathname));
      setSelectedIndex(null);
      setIsScanning(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      if (reports.length === 0) {
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ fileName, reports })
        );
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [reports, fileName]);

  const navigateToTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    syncBrowserPath(tab);
  };

  const processFile = async (file: File) => {
    try {
      const text = await file.text();
      const result = parseReportsJson(text);
      if (!result.ok) {
        setUploadError(result.error);
        setSelectedIndex(null);
        setIsScanning(false);
        navigateToTab('reports');
        return;
      }

      setUploadError(null);
      setReports(result.reports);
      setFileName(file.name);
      setSelectedIndex(null);
      setIsScanning(false);
      if (activeTab !== 'summary') {
        navigateToTab('reports');
      }
    } catch {
      setUploadError(
        'Could not read the selected file. Please check permissions and try again.'
      );
      setSelectedIndex(null);
      setIsScanning(false);
      navigateToTab('reports');
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Reset input value so uploading the same file name again still triggers onChange
    event.target.value = '';
    if (file) {
      void processFile(file);
    }
  };

  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleOpenScan = () => {
    setSelectedIndex(null);
    setIsScanning(true);
    setUploadError(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleTrySampleReport = () => {
    setUploadError(null);
    setReports(DEMO_REPORTS);
    setFileName(DEMO_REPORTS_FILENAME);
    setIsScanning(false);
    navigateToTab('reports');
    const r05Index = DEMO_REPORTS.findIndex((r) => r.report_id === 'R05');
    setSelectedIndex(r05Index >= 0 ? r05Index : 0);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleConfirmScannedReport = (draft: Omit<LabReport, 'report_id'>) => {
    const nextReport: LabReport = {
      ...draft,
      report_id: generateScannedReportId(reports),
    };
    const nextReports = [...reports, nextReport];
    setReports(nextReports);
    setIsScanning(false);
    navigateToTab('reports');
    setSelectedIndex(nextReports.length - 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectReport = (index: number) => {
    setIsScanning(false);
    setSelectedIndex(index);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    navigateToTab(tab);
    setSelectedIndex(null);
    setIsScanning(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackFromDetail = () => {
    setSelectedIndex(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleClearReports = () => {
    setReports([]);
    setFileName(null);
    setSelectedIndex(null);
    setUploadError(null);
  };

  const handleRunSystemCheck = () => {
    setCheckResults(runRuleEngineSelfCheck());
  };

  const handleOpenAndRunSystemCheck = () => {
    setCheckResults(runRuleEngineSelfCheck());
    setSelectedIndex(null);
    setIsScanning(false);
    navigateToTab('about');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const selectedReport =
    selectedIndex !== null && selectedIndex >= 0 && selectedIndex < reports.length
      ? reports[selectedIndex]
      : null;

  const selectedEvaluation =
    selectedIndex !== null &&
    selectedIndex >= 0 &&
    selectedIndex < evaluations.length
      ? evaluations[selectedIndex]
      : null;

  return (
    <div className="flex min-h-screen flex-col text-[#EFF5FA]">
      <DemoBanner />

      <Header
        activeTab={activeTab}
        isDetailView={selectedReport !== null}
        isScanView={isScanning}
        onSelectTab={handleSelectTab}
        onTriggerUpload={handleTriggerUpload}
        onOpenScan={handleOpenScan}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload lab reports JSON file"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10 print:max-w-none print:p-0">
        {isScanning ? (
          <ScanReportScreen
            onCancel={() => {
              setIsScanning(false);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onConfirmReport={handleConfirmScannedReport}
          />
        ) : selectedReport && selectedEvaluation && selectedIndex !== null ? (
          <ReportDetail
            report={selectedReport}
            evaluation={selectedEvaluation}
            currentIndex={selectedIndex}
            totalReports={reports.length}
            backLabel={
              activeTab === 'summary' ? 'Back to Summary' : 'Back to Reports'
            }
            onBack={handleBackFromDetail}
            onSelectIndex={handleSelectReport}
          />
        ) : activeTab === 'home' ? (
          <LandingPage
            onTrySampleReport={handleTrySampleReport}
            onOpenScan={handleOpenScan}
            onOpenReports={() => handleSelectTab('reports')}
            onOpenWhichTests={() => handleSelectTab('which-tests')}
          />
        ) : activeTab === 'summary' ? (
          <SummaryScreen
            summary={summary}
            fileName={fileName}
            onTriggerUpload={handleTriggerUpload}
            onSelectReport={handleSelectReport}
          />
        ) : activeTab === 'which-tests' ? (
          <WhichTestsScreen />
        ) : activeTab === 'about' ? (
          <AboutScreen
            checkResults={checkResults}
            onRunSystemCheck={handleRunSystemCheck}
          />
        ) : (
          <ReportsList
            reports={reports}
            evaluations={evaluations}
            fileName={fileName}
            uploadError={uploadError}
            onDismissError={() => setUploadError(null)}
            onTriggerUpload={handleTriggerUpload}
            onOpenScan={handleOpenScan}
            onTrySampleReport={handleTrySampleReport}
            onFileDropped={(file) => void processFile(file)}
            onClearReports={handleClearReports}
            onSelectReport={handleSelectReport}
          />
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#071018]/85 print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-[#9BB0C4] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="leading-relaxed">
            LabLens — a portfolio project by Salil Gokhale. Demo with fictional
            data. Not medical advice.
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="https://github.com/Salil360-cyber/LabLens-AI-Lab-Report-Explainer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[#CFE0EE] transition-colors hover:text-[#2EC4B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <button
              type="button"
              onClick={handleOpenAndRunSystemCheck}
              className="min-h-[44px] font-medium text-[#2EC4B6] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              System check
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('about')}
              className="min-h-[44px] font-medium text-[#CFE0EE] hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              About
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
