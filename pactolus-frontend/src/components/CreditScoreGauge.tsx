import { cn } from '@/lib/utils';

type CreditScoreGaugeProps = {
  score: number;
  band: 'low' | 'medium' | 'high';
};

const MIN = 300;
const MAX = 850;

const bandStyles = {
  low: { label: 'Low risk', className: 'border-positive-700/30 bg-positive-50 text-positive-700' },
  medium: { label: 'Medium risk', className: 'border-caution-700/30 bg-caution-50 text-caution-700' },
  high: { label: 'High risk', className: 'border-negative-700/30 bg-negative-50 text-negative-700' },
};

const position = (value: number) => ((value - MIN) / (MAX - MIN)) * 100;

export function CreditScoreGauge({ score, band }: CreditScoreGaugeProps) {
  const marker = Math.max(0, Math.min(100, position(score)));
  const style = bandStyles[band];

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Score</p>
          <p className="text-4xl font-semibold tabular-nums text-slate-900">{score}</p>
          <p className="text-xs text-slate-500">
            out of {MAX}
          </p>
        </div>
        <span className={cn('rounded border px-2 py-1 text-sm font-semibold', style.className)}>{style.label}</span>
      </div>

      <div className="mt-5">
        <div className="relative h-2 w-full">
          <div className="absolute inset-0 flex overflow-hidden rounded-sm">
            <div className="bg-negative-700/70" style={{ width: `${position(500)}%` }} />
            <div className="bg-caution-700/50" style={{ width: `${position(680) - position(500)}%` }} />
            <div className="flex-1 bg-positive-700/70" />
          </div>
          <div
            className="absolute -top-1 h-4 w-0.5 bg-slate-900"
            style={{ left: `calc(${marker}% - 1px)` }}
            aria-hidden="true"
          />
        </div>
        <div className="mt-1.5 flex justify-between text-xs tabular-nums text-slate-500">
          <span>{MIN}</span>
          <span>500</span>
          <span>680</span>
          <span>{MAX}</span>
        </div>
      </div>
    </div>
  );
}
