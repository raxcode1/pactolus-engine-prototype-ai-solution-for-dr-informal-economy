import { useState, type ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate, formatMoney } from '@/lib/format';
import type { StatementAnalysis } from '@/services/api';
import { cn } from '@/lib/utils';

type StatementSummaryProps = {
  statement: StatementAnalysis;
  action?: ReactNode;
};

const ROWS_SHOWN = 12;

export function StatementSummary({ statement, action }: StatementSummaryProps) {
  const { signals, currency } = statement;
  const money = (value: number) => formatMoney(value, currency);

  const findings: { label: string; value: string; note: string }[] = [
    {
      label: 'Average daily income',
      value: money(signals.average_daily_income),
      note: `${money(signals.income_deposits)} of income over ${signals.period_days} days`,
    },
    {
      label: 'Income steadiness',
      value: `${Math.round(signals.income_stability)} / 100`,
      note: 'How similar the weekly income totals are',
    },
    {
      label: 'Days with income',
      value: `${Math.round(signals.active_income_days_ratio * 100)}%`,
      note: 'Share of days with at least one income deposit',
    },
    {
      label: 'Net daily cash flow',
      value: money(signals.average_daily_net_flow),
      note: 'All money in minus all money out, per day',
    },
    {
      label: 'Lowest balance',
      value: money(signals.lowest_balance),
      note: signals.days_below_zero ? `${signals.days_below_zero} days ended below zero` : 'Never below zero',
    },
    {
      label: 'Deposits not counted as income',
      value: money(signals.excluded_deposits),
      note: 'Loans, refunds and transfers between own accounts',
    },
  ];

  const [showAll, setShowAll] = useState(false);
  const rows = showAll ? statement.transactions : statement.transactions.slice(0, ROWS_SHOWN);

  return (
    <Card>
      <CardHeader className="gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>What the statement shows</CardTitle>
          <p className="text-sm text-slate-600">
            {statement.account_holder ?? 'Account holder not found'}
            {statement.account_last4 && ` · account ending ${statement.account_last4}`} ·{' '}
            {formatDate(statement.period_start)} to {formatDate(statement.period_end)}
          </p>
        </div>
        {action}
      </CardHeader>
      <CardContent>
        {statement.warnings.length > 0 && (
          <ul className="space-y-1 rounded border border-caution-700/30 bg-caution-50 p-3 text-sm text-caution-700">
            {statement.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        )}

        <dl className="grid gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {findings.map((item) => (
            <div key={item.label} className="bg-white p-3">
              <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{item.label}</dt>
              <dd className="mt-1 text-lg font-semibold tabular-nums text-slate-900">{item.value}</dd>
              <dd className="text-xs text-slate-500">{item.note}</dd>
            </div>
          ))}
        </dl>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Transactions <span className="font-normal text-slate-500">({signals.transaction_count})</span>
            </h3>
            {statement.transactions.length > ROWS_SHOWN && (
              <button
                type="button"
                onClick={() => setShowAll((current) => !current)}
                className="text-sm text-navy-600 underline hover:text-navy-800"
              >
                {showAll ? 'Show fewer' : 'Show all'}
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-300 text-xs uppercase tracking-wide text-slate-500">
                  <th className="py-2 pr-3 font-medium">Date</th>
                  <th className="py-2 pr-3 font-medium">Description</th>
                  <th className="py-2 pr-3 text-right font-medium">Amount</th>
                  <th className="py-2 text-right font-medium">Balance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={`${row.date}-${index}`} className="border-b border-slate-200 last:border-0">
                    <td className="whitespace-nowrap py-2 pr-3 text-slate-600">{row.date}</td>
                    <td className="py-2 pr-3 text-slate-800">
                      {row.description}
                      {row.amount > 0 && !row.counts_as_income && (
                        <span className="ml-2 rounded border border-slate-300 px-1.5 py-0.5 text-xs text-slate-500">
                          not income
                        </span>
                      )}
                    </td>
                    <td
                      className={cn(
                        'whitespace-nowrap py-2 pr-3 text-right tabular-nums',
                        row.amount < 0 ? 'text-negative-700' : 'text-positive-700',
                      )}
                    >
                      {money(row.amount)}
                    </td>
                    <td className="whitespace-nowrap py-2 text-right tabular-nums text-slate-800">
                      {money(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

