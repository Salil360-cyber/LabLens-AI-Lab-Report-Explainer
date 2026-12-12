import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  Info,
  Loader2,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Search,
} from 'lucide-react';
import { convertSymptomsToEnglish } from '../hinglishSymptoms';
import type { ExplainLanguage } from '../rules';
import {
  checkEmergencySymptoms,
  EMERGENCY_MESSAGE,
  filterValidSuggestedTests,
  TELE_MANAS_MESSAGE,
  WHICH_TESTS_DISCLAIMER,
  type EmergencyCheckResult,
  type SuggestedTestItem,
  type ValidatedSuggestedTest,
} from '../symptomSafety';
import { INFO_CARD_CLOSING, INFO_CARD_LABELS } from '../testInfo';
import { SpeechControls } from './SpeechControls';

const LANGUAGES: readonly ExplainLanguage[] = ['English', 'Hindi', 'Marathi'];

const QUICK_EXAMPLE_CHIPS: readonly string[] = [
  'Bahut thakaan aur chakkar',
  'Baar baar peshab aur jalan',
  'Bukhar aur sharir dard',
  'Zyada pyaas aur baar baar peshab',
  'Pairon mein sujan',
  'Aankhein peeli',
];

const REQUEST_TIMEOUT_MS = 20_000;

interface CachedSymptomSuggestion {
  englishText: string;
  tests: ValidatedSuggestedTest[];
}

// Session-scoped cache so repeating the same symptom text is instant.
const sessionSuggestionCache = new Map<string, CachedSymptomSuggestion>();

function cacheKeyFor(rawText: string): string {
  return rawText.trim().replace(/\s+/g, ' ').toLowerCase();
}

function DisclaimerBox() {
  return (
    <div
      role="note"
      className="lab-glass-teal flex items-start gap-3 rounded-xl px-4 py-3.5 text-[#E6F4F8]"
    >
      <Info
        className="mt-0.5 h-5 w-5 shrink-0 text-[#2EC4B6]"
        aria-hidden="true"
      />
      <p className="text-sm font-medium leading-relaxed sm:text-base">
        {WHICH_TESTS_DISCLAIMER}
      </p>
    </div>
  );
}

export function WhichTestsScreen() {
  const [symptoms, setSymptoms] = useState('');
  const [language, setLanguage] = useState<ExplainLanguage>('English');
  const [emergencyResult, setEmergencyResult] =
    useState<EmergencyCheckResult | null>(null);
  const [understoodText, setUnderstoodText] = useState<string | null>(null);
  const [suggestedTests, setSuggestedTests] = useState<
    ValidatedSuggestedTest[] | null
  >(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isTimeoutError, setIsTimeoutError] = useState(false);
  const [lastSubmittedText, setLastSubmittedText] = useState('');

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const runSymptomCheck = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return;
    }

    // Abort any previous in-flight request before starting a new check.
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    setLastSubmittedText(trimmed);

    // Step 1 (code, before any conversion or AI): check emergency warning signs on ORIGINAL text.
    const safetyCheck = checkEmergencySymptoms(trimmed);
    if (safetyCheck.isEmergency) {
      setEmergencyResult(safetyCheck);
      setUnderstoodText(null);
      setSuggestedTests(null);
      setErrorMessage(null);
      setIsTimeoutError(false);
      setIsLoading(false);
      return;
    }

    // Check session cache for instant repeat queries.
    const key = cacheKeyFor(trimmed);
    const cached = sessionSuggestionCache.get(key);
    if (cached) {
      setEmergencyResult(null);
      setErrorMessage(null);
      setIsTimeoutError(false);
      setIsLoading(false);
      setUnderstoodText(cached.englishText);
      setSuggestedTests(cached.tests);
      return;
    }

    // Convert Hinglish/Hindi/Marathi symptom words to simple English before sending to Gemini.
    const converted = convertSymptomsToEnglish(trimmed);
    const textForGemini = converted.englishText || trimmed;

    setEmergencyResult(null);
    setErrorMessage(null);
    setIsTimeoutError(false);
    setSuggestedTests(null);
    setUnderstoodText(textForGemini);
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let didTimeout = false;

    const timeoutId = window.setTimeout(() => {
      didTimeout = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch('/api/suggest-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms: textForGemini }),
        signal: controller.signal,
      });

      const data = (await response.json()) as {
        tests?: SuggestedTestItem[];
        error?: string;
      };

      if (controller.signal.aborted) {
        return;
      }

      if (!response.ok) {
        setErrorMessage(
          data.error ||
            'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.'
        );
        return;
      }

      // Step 3 (code): keep ONLY exact test names from testInfo.ts; drop anything else.
      const validTests = filterValidSuggestedTests(
        Array.isArray(data.tests) ? data.tests : []
      );

      sessionSuggestionCache.set(key, {
        englishText: textForGemini,
        tests: validTests,
      });

      setUnderstoodText(textForGemini);
      setSuggestedTests(validTests);
    } catch {
      if (didTimeout) {
        setIsTimeoutError(true);
        setErrorMessage('Taking too long — please try again');
      } else if (!controller.signal.aborted) {
        setErrorMessage(
          'Suggestions are currently unavailable. Please talk to a doctor about your symptoms.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setIsLoading(false);
      }
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isLoading || symptoms.trim().length === 0) {
      return;
    }
    void runSymptomCheck(symptoms);
  };

  const handleChipClick = (exampleText: string) => {
    setSymptoms(exampleText);
    void runSymptomCheck(exampleText);
  };

  const handleRetry = () => {
    const target = lastSubmittedText || symptoms;
    if (target.trim()) {
      void runSymptomCheck(target);
    }
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setSymptoms('');
    setLastSubmittedText('');
    setEmergencyResult(null);
    setUnderstoodText(null);
    setSuggestedTests(null);
    setErrorMessage(null);
    setIsTimeoutError(false);
    setIsLoading(false);
  };

  const labels = INFO_CARD_LABELS[language];
  const closingText = INFO_CARD_CLOSING[language];

  return (
    <div className="space-y-6">
      {/* Top disclaimer — always visible */}
      <DisclaimerBox />

      {/* Page Header */}
      <section>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl">
          Which tests might help?
        </h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#9BB0C4]">
          Describe how you are feeling in English, Hinglish, Hindi, or Marathi.
          LabLens will first check for urgent warning signs, and otherwise list
          common lab tests a doctor might consider discussing with you.
        </p>
      </section>

      {/* Symptom Input Form */}
      <form
        onSubmit={handleSubmit}
        className="lab-glass rounded-2xl p-5 sm:p-6"
      >
        <label
          htmlFor="symptoms-input"
          className="block text-base font-semibold text-[#F3F8FC]"
        >
          Your symptoms (English, Hinglish, Hindi, or Marathi)
        </label>
        <p className="mt-1 text-sm text-[#9BB0C4]">
          Do not enter your name or personal details.
        </p>

        <textarea
          id="symptoms-input"
          value={symptoms}
          onChange={(event) => setSymptoms(event.target.value)}
          rows={4}
          maxLength={2000}
          placeholder="Example: Bahut thakaan aur chakkar / Feeling tired and weak / थकान और कमजोरी / लघवी करताना जळजळ"
          className="mt-3 block w-full rounded-lg border border-white/15 bg-[#0B1620]/85 px-4 py-3 text-base leading-relaxed text-[#F3F8FC] placeholder:text-[#7E96AA] focus:border-[#2EC4B6] focus:outline-none focus:ring-2 focus:ring-[#2EC4B6]/25"
        />

        {/* Quick example chips */}
        <div className="mt-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8DA4B8]">
            Quick examples — tap to check
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_EXAMPLE_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handleChipClick(chip)}
                className="min-h-[40px] rounded-lg border border-[#2EC4B6]/30 bg-[#102233]/80 px-3.5 py-2 text-left text-sm font-medium text-[#DDEBF4] transition-colors hover:border-[#2EC4B6] hover:bg-[#163147] hover:text-white active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isLoading || symptoms.trim().length === 0}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-5 py-2.5 text-base font-semibold text-[#07131C] transition-colors hover:bg-[#45D9CC] disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-[#7E96AA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
          >
            {isLoading ? (
              <>
                <Loader2
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                <span>Checking…</span>
              </>
            ) : (
              <>
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Check which tests might help</span>
              </>
            )}
          </button>

          {(symptoms.length > 0 ||
            emergencyResult !== null ||
            suggestedTests !== null ||
            errorMessage !== null ||
            isLoading) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-[#CFE0EE] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </form>

      {/* Loading Indicator */}
      {isLoading && (
        <section
          role="status"
          aria-live="polite"
          className="lab-glass flex items-center gap-4 rounded-2xl px-5 py-5 sm:px-6"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2EC4B6]/35 bg-[#2EC4B6]/10 text-[#2EC4B6]">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-base font-semibold text-[#F3F8FC]">
              Checking… usually 5–10 seconds
            </p>
            {understoodText && (
              <p className="text-sm text-[#9BB0C4]">
                We understood:{' '}
                <span className="font-medium text-[#CFE0EE]">
                  {understoodText}
                </span>
              </p>
            )}
          </div>
        </section>
      )}

      {/* Step 1 Emergency Output — shows ONLY the red emergency card, no AI, no test suggestions */}
      {emergencyResult?.isEmergency && (
        <section
          role="alert"
          aria-live="assertive"
          className="rounded-2xl border-2 border-red-400/75 bg-red-950/75 p-5 text-red-50 backdrop-blur-md sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-red-300"
              aria-hidden="true"
            />
            <div className="space-y-3">
              <p className="text-lg font-bold leading-snug text-red-50 sm:text-xl">
                {EMERGENCY_MESSAGE}
              </p>

              {emergencyResult.isSelfHarm && (
                <div className="flex items-start gap-2.5 rounded-lg border border-red-300/45 bg-red-900/50 px-4 py-3.5 text-red-50">
                  <PhoneCall
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-200"
                    aria-hidden="true"
                  />
                  <p className="text-base font-semibold leading-relaxed">
                    {TELE_MANAS_MESSAGE}
                  </p>
                </div>
              )}

              <div className="pt-1">
                <SpeechControls
                  text={
                    emergencyResult.isSelfHarm
                      ? `${EMERGENCY_MESSAGE} ${TELE_MANAS_MESSAGE}`
                      : EMERGENCY_MESSAGE
                  }
                  language="English"
                  variant="emergency"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Error / Timeout State (only when not emergency) */}
      {!emergencyResult?.isEmergency && !isLoading && errorMessage && (
        <section
          role="alert"
          className="lab-glass flex flex-col gap-3 rounded-xl px-5 py-4 text-base text-[#EFF5FA] sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-medium text-[#EFF5FA]">{errorMessage}</p>
          {(isTimeoutError || lastSubmittedText.length > 0) && (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-4 py-2 text-sm font-semibold text-[#07131C] transition-colors hover:bg-[#45D9CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap"
            >
              <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
        </section>
      )}

      {/* Step 2 + Step 3 Results (only when not emergency) */}
      {!emergencyResult?.isEmergency && !isLoading && suggestedTests !== null && (
        <section aria-live="polite" className="space-y-5">
          {understoodText && (
            <div className="rounded-xl border border-[#2EC4B6]/30 bg-[#102233]/80 px-4 py-3 text-sm text-[#CFE0EE] sm:text-base">
              <span className="font-semibold text-[#5ED8CD]">
                We understood:
              </span>{' '}
              <span className="text-[#F3F8FC]">{understoodText}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#F3F8FC]">
                Tests a doctor might consider
              </h2>
              <p className="mt-0.5 text-sm font-medium text-[#9BB0C4]">
                AI-assisted test list with verified static test guides — not
                medical advice.
              </p>
            </div>

            {suggestedTests.length > 0 && (
              <div
                role="group"
                aria-label="Test guide language"
                className="inline-flex w-full items-center gap-1 rounded-lg border border-white/10 bg-[#0B1620]/70 p-1 sm:w-auto"
              >
                {LANGUAGES.map((lang) => {
                  const isSelected = lang === language;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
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
            )}
          </div>

          {suggestedTests.length === 0 ? (
            <div className="lab-glass rounded-xl px-5 py-5 text-base leading-relaxed text-[#B6C7D6]">
              No tests from LabLens’s standard list matched what you described.
              Please speak with a doctor so they can guide you on the right
              checks.
            </div>
          ) : (
            <div className="space-y-5">
              {suggestedTests.map((item) => {
                const copy = item.info.copy[language];
                return (
                  <article
                    key={item.name}
                    className="lab-glass overflow-hidden rounded-2xl"
                  >
                    {/* Card Header + AI 1-line rationale */}
                    <div className="border-b border-white/10 bg-[#13293B]/65 px-5 py-4 sm:px-6 sm:py-5">
                      <h3 className="font-serif text-xl font-medium tracking-tight text-[#F3F8FC] sm:text-2xl">
                        {copy.displayName}
                      </h3>

                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {item.why && (
                          <div className="rounded-lg border border-[#2EC4B6]/20 bg-[#0B1620]/65 px-4 py-3">
                            <p className="text-xs font-semibold text-[#5ED8CD]">
                              Why a doctor might consider it
                            </p>
                            <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                              {item.why}
                            </p>
                          </div>
                        )}

                        {item.what_it_shows && (
                          <div className="rounded-lg border border-[#2EC4B6]/20 bg-[#0B1620]/65 px-4 py-3">
                            <p className="text-xs font-semibold text-[#5ED8CD]">
                              What it can show
                            </p>
                            <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                              {item.what_it_shows}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Static Test Info Card */}
                    <div className="space-y-4 px-5 py-5 sm:px-6">
                      <div>
                        <h4 className="text-sm font-semibold text-[#5ED8CD]">
                          {labels.measures}
                        </h4>
                        <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                          {copy.measures}
                        </p>
                      </div>

                      <div className="border-t border-white/10 pt-3.5">
                        <h4 className="text-sm font-semibold text-[#5ED8CD]">
                          {labels.whyOrdered}
                        </h4>
                        <p className="mt-1 text-base leading-relaxed text-[#E6EFF6]">
                          {copy.whyOrdered}
                        </p>
                      </div>

                      <div className="border-t border-white/10 pt-3.5">
                        <h4 className="text-sm font-semibold text-[#F3F8FC]">
                          {copy.highLabel ?? labels.highTitle}
                        </h4>
                        <p className="mt-1 text-base leading-relaxed text-[#C6D6E4]">
                          {copy.highLinkedWith}
                        </p>
                      </div>

                      <div className="border-t border-white/10 pt-3.5">
                        <h4 className="text-sm font-semibold text-[#F3F8FC]">
                          {copy.lowLabel ?? labels.lowTitle}
                        </h4>
                        <p className="mt-1 text-base leading-relaxed text-[#C6D6E4]">
                          {copy.lowLinkedWith}
                        </p>
                      </div>

                      <div className="border-t border-white/10 pt-3.5">
                        <a
                          href={item.info.learnMoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#5ED8CD] hover:text-[#9DF0E7] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6]"
                        >
                          <span>{labels.learnMore}</span>
                          <ExternalLink
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </div>

                      <div className="rounded-lg border border-[#2EC4B6]/25 bg-[#0B1620]/65 px-4 py-3">
                        <p className="text-sm font-semibold leading-relaxed text-[#F3F8FC] sm:text-base">
                          {closingText}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Bottom disclaimer — always visible */}
      <DisclaimerBox />
    </div>
  );
}
