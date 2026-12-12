import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ExplainLanguage } from '../rules';
import {
  INFO_CARD_CLOSING,
  INFO_CARD_LABELS,
  type TestInfoEntry,
} from '../testInfo';

const LANGUAGES: readonly ExplainLanguage[] = ['English', 'Hindi', 'Marathi'];

interface TestInfoModalProps {
  testName: string;
  info: TestInfoEntry | null;
  language: ExplainLanguage;
  onLanguageChange: (language: ExplainLanguage) => void;
  onClose: () => void;
}

export function TestInfoModal({
  testName,
  info,
  language,
  onLanguageChange,
  onClose,
}: TestInfoModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const labels = INFO_CARD_LABELS[language];
  const closingText = INFO_CARD_CLOSING[language];
  const copy = info ? info.copy[language] : null;
  const learnMoreUrl = info
    ? info.learnMoreUrl
    : 'https://medlineplus.gov/lab-tests/';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="test-info-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#040A10]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-[#2EC4B6]/25 bg-[#0F1E2C] text-[#EFF5FA] shadow-2xl shadow-black/60 sm:rounded-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0F1E2C]/95 px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
          <div>
            <p className="text-xs font-semibold text-[#5ED8CD]">
              {labels.whatIsThisTest}
            </p>
            <h2
              id="test-info-modal-title"
              className="mt-0.5 font-serif text-xl font-medium tracking-tight text-[#F3F8FC] sm:text-2xl"
            >
              {copy ? copy.displayName : testName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close test guide"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-[#9BB0C4] transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Language Toggle */}
        <div className="border-b border-white/10 bg-[#0B1620]/60 px-5 py-3 sm:px-7">
          <div
            role="group"
            aria-label="Test guide language"
            className="inline-flex w-full items-center gap-1 rounded-lg border border-white/10 bg-[#0B1620]/80 p-1 sm:w-auto"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = lang === language;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLanguageChange(lang)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] flex-1 rounded-md px-3.5 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] sm:flex-initial ${
                    isSelected
                      ? 'bg-[#2EC4B6] text-[#07131C]'
                      : 'text-[#B6C7D6] hover:text-[#F3F8FC]'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
          {copy ? (
            <>
              <div>
                <h3 className="text-sm font-semibold text-[#5ED8CD]">
                  {labels.measures}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                  {copy.measures}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-semibold text-[#5ED8CD]">
                  {labels.whyOrdered}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                  {copy.whyOrdered}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-semibold text-[#F3F8FC]">
                  {copy.highLabel ?? labels.highTitle}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#C6D6E4]">
                  {copy.highLinkedWith}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-semibold text-[#F3F8FC]">
                  {copy.lowLabel ?? labels.lowTitle}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-[#C6D6E4]">
                  {copy.lowLinkedWith}
                </p>
              </div>
            </>
          ) : (
            <p className="text-base leading-relaxed text-[#C6D6E4]">
              A built-in guide for “{testName}” is not included yet. You can look
              up this test in the MedlinePlus laboratory test directory below.
            </p>
          )}

          {/* Learn More Link */}
          <div className="border-t border-white/10 pt-4">
            <a
              href={learnMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#5ED8CD] hover:text-[#9DF0E7] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
            >
              <span>{labels.learnMore}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Mandatory Closing Note */}
          <div className="rounded-lg border border-[#2EC4B6]/25 bg-[#0B1620]/70 px-4 py-3.5">
            <p className="text-sm font-semibold leading-relaxed text-[#F3F8FC] sm:text-base">
              {closingText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
