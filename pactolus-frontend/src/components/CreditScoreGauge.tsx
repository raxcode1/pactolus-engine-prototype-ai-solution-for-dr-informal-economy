import { Progress } from '@/components/ui/progress';

type CreditScoreGaugeProps = {
  score: number;
};

export function CreditScoreGauge({ score }: CreditScoreGaugeProps) {
  const normalized = Math.max(0, Math.min(100, ((score - 300) / (850 - 300)) * 100));

  let tone = 'bg-emerald-500';
  if (score < 500) tone = 'bg-rose-500';
  else if (score < 680) tone = 'bg-amber-500';

  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-[10px] border-slate-200 bg-white shadow-inner">
        <div className={`absolute inset-[10px] rounded-full ${tone}`} style={{ opacity: 0.12 }} />
        <div className="relative text-center">
          <div className="text-4xl font-bold text-slate-900">{score}</div>
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500">score</div>
        </div>
      </div>

      <div className="w-full max-w-xs">
        <Progress value={normalized} className="h-3" />
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-[0.18em] text-slate-500">
          <span>300</span>
          <span>850</span>
        </div>
      </div>
    </div>
  );
}
