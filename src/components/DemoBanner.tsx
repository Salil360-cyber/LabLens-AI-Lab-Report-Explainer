import { Info } from 'lucide-react';

export function DemoBanner() {
  return (
    <div
      role="note"
      aria-label="Demo disclaimer"
      className="w-full border-b border-[#2EC4B6]/20 bg-[#071018]/95 print:hidden"
    >
      <div className="mx-auto flex max-w-6xl items-start gap-2.5 px-4 py-2.5 sm:items-center sm:px-6">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#2EC4B6] sm:mt-0"
          aria-hidden="true"
        />
        <p className="text-xs font-medium leading-snug text-[#CFE4EE] sm:text-sm">
          Demo with fictional reports only. Not medical advice. Never upload real
          reports.
        </p>
      </div>
    </div>
  );
}
