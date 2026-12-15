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
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-slate-300 text-xs uppercase tracking-wide text-slate-500">
          <th className="py-2 pr-3 font-medium">Factor</th>
          <th className="py-2 pr-3 font-medium">What it shows</th>
          <th className="py-2 text-right font-medium">Share of score</th>
        </tr>
      </thead>
      <tbody>
        {factors.map((factor) => (
          <tr key={factor.label} className="border-b border-slate-200 last:border-0 align-top">
            <td className="py-2.5 pr-3 font-medium capitalize text-slate-800">{factor.label}</td>
            <td className="py-2.5 pr-3 text-slate-600">{factor.description}</td>
            <td className="py-2.5 text-right font-semibold tabular-nums text-slate-900">
              {Math.round(factor.value * 100)}%
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
