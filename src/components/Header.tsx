import { Camera, Upload } from 'lucide-react';

export type ActiveTab = 'home' | 'reports' | 'summary' | 'which-tests' | 'about';

interface HeaderProps {
  activeTab: ActiveTab;
  isDetailView: boolean;
  isScanView: boolean;
  onSelectTab: (tab: ActiveTab) => void;
  onTriggerUpload: () => void;
  onOpenScan: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'reports', label: 'Reports' },
  { id: 'summary', label: 'Summary' },
  { id: 'which-tests', label: 'Which tests?' },
  { id: 'about', label: 'About' },
];

export function Header({
  activeTab,
  isDetailView,
  isScanView,
  onSelectTab,
  onTriggerUpload,
  onOpenScan,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-[#0B1620]/88 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-3 py-3 sm:gap-6 sm:px-6 sm:py-3.5">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          aria-current={
            !isDetailView && !isScanView && activeTab === 'home'
              ? 'page'
              : undefined
          }
          className="min-h-[44px] font-serif text-xl font-medium tracking-tight text-[#F3F8FC] transition-colors hover:text-[#2EC4B6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          LabLens
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium lg:text-base"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              !isDetailView && !isScanView && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] px-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] ${
                  isActive
                    ? 'text-[#2EC4B6] underline decoration-[#2EC4B6] decoration-2 underline-offset-8'
                    : 'text-[#B6C7D6] hover:text-[#F3F8FC]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenScan}
            aria-pressed={isScanView}
            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm ${
              isScanView
                ? 'border-[#2EC4B6] bg-[#2EC4B6]/15 text-[#9DF0E7]'
                : 'border-[#2EC4B6]/45 bg-[#102233]/75 text-[#EFF5FA] hover:border-[#2EC4B6] hover:bg-[#152D42]'
            }`}
          >
            <Camera
              className="h-4 w-4 shrink-0 text-[#2EC4B6]"
              aria-hidden="true"
            />
            <span>Scan a photo</span>
          </button>

          <button
            type="button"
            onClick={onTriggerUpload}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#2EC4B6] px-2.5 py-2 text-xs font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm"
          >
            <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Upload JSON</span>
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation row */}
      <nav
        aria-label="Primary mobile"
        className="flex items-center border-t border-white/10 px-1.5 md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            !isDetailView && !isScanView && activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex-1 border-b-2 px-1 py-2.5 text-center text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2EC4B6] sm:px-2 sm:text-sm ${
                isActive
                  ? 'border-[#2EC4B6] text-[#2EC4B6]'
                  : 'border-transparent text-[#B6C7D6] hover:text-[#F3F8FC]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
