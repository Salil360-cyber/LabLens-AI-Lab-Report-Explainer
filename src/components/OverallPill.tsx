import type { OverallStatus } from '../rules';

interface OverallPillProps {
  status: OverallStatus;
  size?: 'sm' | 'lg';
  surface?: 'dark' | 'light';
}

const DARK_SURFACE_STYLES: Record<OverallStatus, string> = {
  'Urgent: contact doctor today':
    'border-red-400/50 bg-red-500/20 text-red-100',
  'Check report':
    'border-slate-400/40 bg-slate-400/15 text-slate-100',
  'Discuss with doctor':
    'border-amber-400/50 bg-amber-500/20 text-amber-100',
  'All within range':
    'border-[#2EC4B6]/50 bg-[#2EC4B6]/15 text-[#9DF0E7]',
};

const LIGHT_SURFACE_STYLES: Record<OverallStatus, string> = {
  'Urgent: contact doctor today':
    'border-red-200 bg-red-100 text-red-900',
  'Check report':
    'border-slate-300 bg-slate-100 text-slate-800',
  'Discuss with doctor':
    'border-amber-200 bg-amber-100 text-amber-950',
  'All within range':
    'border-teal-200 bg-teal-50 text-teal-900',
};

export function OverallPill({
  status,
  size = 'sm',
  surface = 'dark',
}: OverallPillProps) {
  const sizeClasses =
    size === 'lg'
      ? 'px-4 py-2 text-base font-semibold sm:text-lg'
      : 'px-3 py-1 text-sm font-semibold';

  const palette =
    surface === 'light'
      ? LIGHT_SURFACE_STYLES[status]
      : DARK_SURFACE_STYLES[status];

  return (
    <span
      className={`inline-flex items-center rounded-full border leading-snug ${sizeClasses} ${palette}`}
    >
      {status}
    </span>
  );
}
