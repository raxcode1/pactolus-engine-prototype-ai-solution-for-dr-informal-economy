type FactorEntry = {
  label: string;
  value: number;
  description: string;
};

type FactorListProps = {
  factors: FactorEntry[];
};

export function FactorList({ factors }: FactorListProps) {
  return (
    <div className="space-y-3">
      {factors.map((factor) => (
        <div key={factor.label} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div className="font-medium text-slate-800">{factor.label}</div>
            <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
              {Math.round(factor.value * 100)}%
            </span>
          </div>
          <p className="text-sm text-slate-600">{factor.description}</p>
        </div>
      ))}
    </div>
  );
}
