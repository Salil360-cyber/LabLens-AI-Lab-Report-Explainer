import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2 } from 'lucide-react';
import type { LabReport } from '../types/labReport';
import {
  buildExplainPayload,
  type ExplainLanguage,
  type ReportRuleResult,
} from '../rules';
import { SpeechControls } from './SpeechControls';

const LANGUAGES: readonly ExplainLanguage[] = ['English', 'Hindi', 'Marathi'];

interface ReportExplanationProps {
  report: LabReport;
  evaluation: ReportRuleResult;
  reportKey: string;
  language: ExplainLanguage;
  onLanguageChange: (language: ExplainLanguage) => void;
  explanations: Record<string, string>;
  onSaveExplanation: (cacheKey: string, explanation: string) => void;
}

export function ReportExplanation({
  report,
  evaluation,
  reportKey,
  language,
  onLanguageChange,
  explanations,
  onSaveExplanation,
}: ReportExplanationProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const cacheKey = `${reportKey}:${language}`;
  const activeExplanation = explanations[cacheKey] ?? null;

  useEffect(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
    setError(null);
  }, [reportKey]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleLanguageChange = (nextLanguage: ExplainLanguage) => {
    if (nextLanguage === language) {
      return;
    }
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    onLanguageChange(nextLanguage);
    setIsLoading(false);
    setError(null);
  };

  const handleExplain = async () => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setIsLoading(true);
    setError(null);

    try {
      const payload = buildExplainPayload(report, evaluation);

      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          language,
          report: payload,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        setError('Explanation unavailable');
        return;
      }

      const data = (await response.json()) as { explanation?: unknown };
      if (
        typeof data.explanation !== 'string' ||
        data.explanation.trim().length === 0
      ) {
        setError('Explanation unavailable');
        return;
      }

      onSaveExplanation(cacheKey, data.explanation as string);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setError('Explanation unavailable');
    } finally {
      if (abortControllerRef.current === controller) {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    }
  };

  return (
    <section
      aria-labelledby="explain-heading"
      className="lab-glass rounded-2xl px-5 py-5 sm:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="explain-heading"
            className="font-serif text-xl font-medium text-[#F3F8FC] sm:text-2xl"
          >
            Plain-language explanation
          </h2>
          <p className="mt-0.5 text-sm text-[#9BB0C4]">
            Choose a language to generate a simple summary based only on the
            checked results.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Explanation language"
            className="inline-flex w-full items-center gap-1 rounded-lg border border-white/10 bg-[#0B1620]/70 p-1 sm:w-auto"
          >
            {LANGUAGES.map((lang) => {
              const isSelected = lang === language;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  aria-pressed={isSelected}
                  className={`min-h-[40px] flex-1 rounded-md px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] sm:flex-initial ${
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

          <button
            type="button"
            onClick={() => void handleExplain()}
            disabled={isLoading}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-5 py-2.5 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0 sm:min-h-[44px] sm:w-auto"
          >
            {isLoading && (
              <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
            )}
            <span>{isLoading ? 'Explaining…' : 'Explain this report'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-3 rounded-lg border border-white/15 bg-[#0B1620]/65 px-4 py-3.5 text-[#EFF5FA]"
        >
          <AlertCircle
            className="h-5 w-5 shrink-0 text-[#9BB0C4]"
            aria-hidden="true"
          />
          <p className="text-base font-medium text-[#EFF5FA]">{error}</p>
        </div>
      )}

      {activeExplanation && !error && (
        <div className="mt-5 border-t border-white/10 pt-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-[#5ED8CD]">
              AI-written explanation — not medical advice
            </p>
            <SpeechControls text={activeExplanation} language={language} />
          </div>
          <div className="mt-3 max-w-3xl whitespace-pre-line text-base leading-relaxed text-[#E6EFF6]">
            {activeExplanation}
          </div>
        </div>
      )}
    </section>
  );
}
