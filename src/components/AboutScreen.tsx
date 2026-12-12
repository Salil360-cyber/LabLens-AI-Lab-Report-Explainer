import { Check, Play, X } from 'lucide-react';
import type { RuleCheckResult } from '../rules';

interface AboutScreenProps {
  checkResults: RuleCheckResult[] | null;
  onRunSystemCheck: () => void;
}

const ABOUT_POINTS = [
  {
    title: 'Fictional data only',
    body: 'LabLens is a demonstration built strictly for fictional lab reports. Never upload real patient lab reports, personal identifiers, or medical records.',
  },
  {
    title: 'Code checks the numbers; AI only explains',
    body: 'Deterministic code in the rule engine checks missing values, verifies expected units, and compares each measurement against the lab’s printed reference range. When you request an explanation, AI is only given those checked results—never the patient’s name—to summarize them in plain language.',
  },
  {
    title: 'Demo critical limits are not clinical advice',
    body: 'The critical low and high thresholds built into this app are simplified demonstration values created for this project only. They are not clinical guidelines and must not be used for medical decisions.',
  },
  {
    title: 'No diagnosis or treatment suggestions',
    body: 'LabLens does not diagnose medical conditions, does not name diseases a person has, and never suggests medicines, doses, antibiotics, diets, or home remedies. Always review lab results with a qualified doctor.',
  },
  {
    title: 'Photo scan values require your confirmation',
    body: 'Uploaded photos are read in memory only to extract printed test rows and are never saved. You review and edit every row before any rule-engine checks run.',
  },
];

export function AboutScreen({
  checkResults,
  onRunSystemCheck,
}: AboutScreenProps) {
  const passedCount = checkResults
    ? checkResults.filter((item) => item.passed).length
    : 0;
  const totalCount = checkResults ? checkResults.length : 0;
  const allPassed = checkResults !== null && passedCount === totalCount;

  return (
    <section aria-labelledby="about-heading" className="space-y-8">
      <div>
        <h1
          id="about-heading"
          className="font-serif text-3xl font-medium tracking-tight text-[#F3F8FC] sm:text-4xl"
        >
          About LabLens
        </h1>
        <p className="mt-1 text-base text-[#9BB0C4]">
          How this demo works, its boundaries, and built-in rule verification.
        </p>
      </div>

      {/* Clear Boundaries & Scope */}
      <div className="lab-glass divide-y divide-white/10 overflow-hidden rounded-2xl">
        {ABOUT_POINTS.map((point) => (
          <div key={point.title} className="px-5 py-5 sm:px-8 sm:py-6">
            <h2 className="text-lg font-semibold text-[#F3F8FC]">
              {point.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-[#B6C7D6]">
              {point.body}
            </p>
          </div>
        ))}
      </div>

      {/* Automated Rule Engine System Check */}
      <section
        aria-labelledby="system-check-heading"
        className="lab-glass overflow-hidden rounded-2xl"
      >
        <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h2
              id="system-check-heading"
              className="font-serif text-xl font-medium text-[#F3F8FC] sm:text-2xl"
            >
              Rule engine system check
            </h2>
            <p className="mt-0.5 text-sm text-[#9BB0C4]">
              Run automated tests directly against the live rule engine and
              symptom safety checks to verify boundary, unit, missing-value,
              critical-limit, culture, and Hinglish emergency logic.
            </p>
          </div>

          <button
            type="button"
            onClick={onRunSystemCheck}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2EC4B6] px-5 py-2.5 text-base font-semibold text-[#07131C] transition-colors duration-150 hover:bg-[#45D9CC] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] whitespace-nowrap shrink-0"
          >
            <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>System check</span>
          </button>
        </div>

        {checkResults === null ? (
          <p className="px-5 py-6 text-base text-[#B6C7D6] sm:px-8">
            Press <span className="font-semibold text-[#F3F8FC]">System check</span>{' '}
            to run all automated rule-engine and emergency safety tests.
          </p>
        ) : (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0B1620]/50 px-5 py-3.5 sm:px-8">
              <p
                className={`text-base font-semibold tabular-nums ${
                  allPassed ? 'text-[#5ED8CD]' : 'text-red-300'
                }`}
              >
                {allPassed
                  ? `All ${totalCount} checks passed`
                  : `${passedCount} of ${totalCount} checks passed`}
              </p>
              <span className="text-sm text-[#9BB0C4]">
                Executed live against rules.ts, symptomSafety.ts &amp;
                hinglishSymptoms.ts
              </span>
            </div>

            <ul className="divide-y divide-white/10">
              {checkResults.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-medium text-[#F3F8FC]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#9BB0C4] sm:text-sm">
                      Expected: {item.expected} · Actual: {item.actual}
                    </p>
                  </div>

                  <div
                    className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-sm font-bold whitespace-nowrap ${
                      item.passed ? 'text-[#5ED8CD]' : 'text-red-300'
                    }`}
                  >
                    {item.passed ? (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.passed ? 'PASS' : 'FAIL'}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </section>
  );
}
