import { useEffect, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import type { LabReport } from '../types/labReport';
import type { ReportRuleResult } from '../rules';
import {
  evaluateLifestyleTipsGate,
  SCREENING_QUESTIONS,
  type ScreeningAnswers,
  type ScreeningQuestionId,
  type YesNoAnswer,
} from '../tipsLibrary';

interface LifestyleTipsSectionProps {
  report: LabReport;
  evaluation: ReportRuleResult;
  reportKey: string;
}

const INITIAL_ANSWERS: ScreeningAnswers = {
  pregnant: null,
  regularMedicines: null,
  chronicDisease: null,
};

export function LifestyleTipsSection({
  report,
  evaluation,
  reportKey,
}: LifestyleTipsSectionProps) {
  const [answers, setAnswers] = useState<ScreeningAnswers>(INITIAL_ANSWERS);

  // Reset screening answers whenever switching to a different report.
  useEffect(() => {
    setAnswers(INITIAL_ANSWERS);
  }, [reportKey]);

  const gate = evaluateLifestyleTipsGate(report, evaluation, answers);

  const handleAnswer = (questionId: ScreeningQuestionId, value: YesNoAnswer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const showQuestions =
    gate.kind === 'needs_screening' ||
    gate.kind === 'show_tips' ||
    (gate.kind === 'blocked' &&
      Object.values(answers).some((ans) => ans === 'yes'));

  return (
    <section
      aria-labelledby="lifestyle-tips-heading"
      className="lab-glass overflow-hidden rounded-2xl"
    >
      <div className="border-b border-white/10 px-5 py-4 sm:px-8 sm:py-5">
        <h2
          id="lifestyle-tips-heading"
          className="font-serif text-xl font-medium text-[#F3F8FC] sm:text-2xl"
        >
          General lifestyle tips
        </h2>
      </div>

      <div className="space-y-6 px-5 py-5 sm:px-8 sm:py-6">
        {gate.kind === 'none' && (
          <p className="text-base text-[#B6C7D6]">
            No general lifestyle tips apply to the results in this report.
          </p>
        )}

        {showQuestions && (
          <div className="space-y-4">
            <p className="text-base text-[#CFE0EE]">
              Before viewing general tips, please answer these three quick
              questions:
            </p>

            <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#0B1620]/55">
              {SCREENING_QUESTIONS.map((question) => {
                const current = answers[question.id];
                return (
                  <div
                    key={question.id}
                    className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <p className="text-base font-medium text-[#F3F8FC]">
                      {question.label}
                    </p>
                    <div
                      role="group"
                      aria-label={question.label}
                      className="inline-flex items-center gap-2 shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => handleAnswer(question.id, 'yes')}
                        aria-pressed={current === 'yes'}
                        className={`min-h-[44px] min-w-[72px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] ${
                          current === 'yes'
                            ? 'border-[#2EC4B6] bg-[#2EC4B6] text-[#07131C]'
                            : 'border-white/15 bg-white/5 text-[#DCE8F2] hover:bg-white/10'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAnswer(question.id, 'no')}
                        aria-pressed={current === 'no'}
                        className={`min-h-[44px] min-w-[72px] rounded-lg border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EC4B6] ${
                          current === 'no'
                            ? 'border-[#2EC4B6] bg-[#2EC4B6] text-[#07131C]'
                            : 'border-white/15 bg-white/5 text-[#DCE8F2] hover:bg-white/10'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {gate.kind === 'blocked' && (
          <div
            role="note"
            className="flex items-start gap-3 rounded-xl border border-[#2EC4B6]/30 bg-[#0B1620]/70 px-4 py-4 text-[#EFF5FA]"
          >
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#2EC4B6]"
              aria-hidden="true"
            />
            <p className="text-base font-semibold leading-relaxed text-[#F3F8FC]">
              {gate.message}
            </p>
          </div>
        )}

        {gate.kind === 'show_tips' && (
          <div className="space-y-5">
            {gate.matchedTips.map((card) => (
              <div
                key={card.id}
                className="rounded-xl border border-white/12 bg-[#0B1620]/65 p-5 sm:p-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-base font-bold text-[#F3F8FC] sm:text-lg">
                    {card.heading}
                  </h3>
                  <span className="text-xs font-medium text-[#5ED8CD] sm:text-sm">
                    Source: {card.source}
                  </span>
                </div>

                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-[#DCE8F2]">
                  {card.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-white/10 pt-3.5 text-sm font-semibold text-[#CFE0EE]">
                  {card.closing}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
