import { useMemo, useState } from 'react';
import { useCreditScore } from '@/hooks/useCreditScore';
import { CreditScoreGauge } from '@/components/CreditScoreGauge';
import { FactorList } from '@/components/FactorList';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { sampleProfiles, type SampleProfileKey } from '@/data/sampleProfiles';
import { formatMoney } from '@/lib/format';
import type { StatementAnalysis } from '@/services/api';

const defaultForm = {
  applicant_id: 'A-1001',
  daily_cash_sales: 1500,
  supplier_invoice_frequency: 30,
  telco_topup_amount: 250,
  utility_payment_history: 90,
  foot_traffic_index: 78,
  geo_latitude: 18.5,
  geo_longitude: -69.9,
  business_sector: 'colmado',
  income_cycle: 'daily',
};

type FormState = typeof defaultForm;
type NumberField = Exclude<keyof FormState, 'applicant_id' | 'business_sector' | 'income_cycle'>;

const factorDescriptions: Record<string, string> = {
  daily_cash_sales: 'Steady daily income supports repayment.',
  supplier_invoice_frequency: 'Regular supplier purchases point to an active business.',
  telco_topup_amount: 'Phone top-ups reflect day-to-day transaction activity.',
  utility_payment_history: 'On-time utility payments show payment discipline.',
  foot_traffic_index: 'Customer flow indicates commercial activity.',
  statement_daily_income: 'Income confirmed by the bank statement.',
  statement_income_stability: 'Steady weekly income in the bank statement.',
};

const activityFields: { field: NumberField; label: string; step?: string }[] = [
  { field: 'daily_cash_sales', label: 'Daily cash sales' },
  { field: 'supplier_invoice_frequency', label: 'Supplier invoice frequency' },
  { field: 'telco_topup_amount', label: 'Phone top-up amount' },
  { field: 'utility_payment_history', label: 'Utility payment history' },
  { field: 'foot_traffic_index', label: 'Foot traffic index' },
];

const locationFields: { field: NumberField; label: string; step?: string }[] = [
  { field: 'geo_latitude', label: 'Latitude', step: '0.1' },
  { field: 'geo_longitude', label: 'Longitude', step: '0.1' },
];

const selectClass =
  'h-10 w-full rounded border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-navy-600 focus:outline-none focus:ring-1 focus:ring-navy-600';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
    </label>
  );
}

type DashboardProps = {
  statement: StatementAnalysis | null;
  onRemoveStatement: () => void;
  onAddStatement: () => void;
};

export default function Dashboard({ statement, onRemoveStatement, onAddStatement }: DashboardProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const { mutate, data, isPending, error } = useCreditScore();

  const factors = useMemo(() => {
    if (!data?.explainability?.feature_importance) return [];

    return Object.entries(data.explainability.feature_importance)
      .map(([key, value]) => ({
        label: key.replace(/_/g, ' '),
        value,
        description: factorDescriptions[key] ?? 'Location-based risk pattern.',
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  }, [data]);

  const updateForm = (field: keyof FormState, value: string | number) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    mutate({
      ...form,
      daily_cash_sales: Number(form.daily_cash_sales),
      supplier_invoice_frequency: Number(form.supplier_invoice_frequency),
      telco_topup_amount: Number(form.telco_topup_amount),
      utility_payment_history: Number(form.utility_payment_history),
      foot_traffic_index: Number(form.foot_traffic_index),
      geo_latitude: Number(form.geo_latitude),
      geo_longitude: Number(form.geo_longitude),
      statement: statement
        ? {
            average_daily_income: statement.signals.average_daily_income,
            income_stability: statement.signals.income_stability,
          }
        : null,
    });
  };

  const declaredSales = Number(form.daily_cash_sales);
  const statementIncome = statement?.signals.average_daily_income ?? 0;
  const declaredFarAbove = statement !== null && declaredSales > statementIncome * 1.5;

  const renderNumberField = ({ field, label, step }: { field: NumberField; label: string; step?: string }) => (
    <Field key={field} label={label}>
      <Input
        type="number"
        step={step}
        value={form[field]}
        onChange={(event) => updateForm(field, Number(event.target.value))}
      />
    </Field>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">New credit assessment</h1>
          <p className="text-sm text-slate-600">
            Enter the applicant's business activity to estimate a credit score from 300 to 850.
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          <span>Load sample applicant</span>
          <select
            className={`${selectClass} w-auto`}
            defaultValue=""
            onChange={(event) => {
              const key = event.target.value as SampleProfileKey;
              if (key) setForm(sampleProfiles[key]);
            }}
          >
            <option value="" disabled>
              Choose
            </option>
            {Object.entries(sampleProfiles).map(([key, profile]) => (
              <option key={key} value={key}>
                {profile.applicant_id} ({profile.business_sector})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardHeader>
            <CardTitle>Applicant details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <fieldset className="grid gap-4 md:grid-cols-3">
                <legend className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Applicant</legend>
                <Field label="Applicant ID">
                  <Input value={form.applicant_id} onChange={(event) => updateForm('applicant_id', event.target.value)} />
                </Field>
                <Field label="Business sector">
                  <select
                    value={form.business_sector}
                    onChange={(event) => updateForm('business_sector', event.target.value)}
                    className={selectClass}
                  >
                    <option value="colmado">Colmado</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="transport">Transport</option>
                    <option value="retail">Retail</option>
                  </select>
                </Field>
                <Field label="Income cycle">
                  <select
                    value={form.income_cycle}
                    onChange={(event) => updateForm('income_cycle', event.target.value)}
                    className={selectClass}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </Field>
              </fieldset>

              <fieldset className="grid gap-4 border-t border-slate-200 pt-5 md:grid-cols-2">
                <legend className="sr-only">Business activity</legend>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:col-span-2">
                  Business activity
                </p>
                {activityFields.map(renderNumberField)}
              </fieldset>

              <section className="border-t border-slate-200 pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Bank statement</p>
                {statement ? (
                  <div className="space-y-2 rounded border border-slate-200 bg-slate-50 p-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="text-slate-700">
                        <p className="font-medium text-slate-900">
                          {statement.account_holder ?? 'Statement attached'}
                          {statement.account_last4 && ` · account ending ${statement.account_last4}`}
                        </p>
                        <p>
                          {formatMoney(statementIncome, statement.currency)} income per day · steadiness{' '}
                          {Math.round(statement.signals.income_stability)}/100 · {statement.signals.period_days} days
                        </p>
                      </div>
                      <Button type="button" variant="ghost" size="sm" onClick={onRemoveStatement}>
                        Remove
                      </Button>
                    </div>
                    {declaredFarAbove && (
                      <p className="rounded border border-caution-700/30 bg-caution-50 p-2 text-caution-700">
                        Declared daily cash sales ({formatMoney(declaredSales, statement.currency)}) are well above the
                        income the statement shows. A reviewer would ask about the difference.
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded border border-dashed border-slate-300 p-3 text-sm">
                    <p className="text-slate-600">No statement attached. The score uses the form only.</p>
                    <Button type="button" variant="outline" size="sm" onClick={onAddStatement}>
                      Add statement
                    </Button>
                  </div>
                )}
              </section>

              <fieldset className="grid gap-4 border-t border-slate-200 pt-5 md:grid-cols-2">
                <legend className="sr-only">Location</legend>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 md:col-span-2">Location</p>
                {locationFields.map(renderNumberField)}
              </fieldset>

              <div className="flex justify-end border-t border-slate-200 pt-5">
                <Button type="submit" disabled={isPending}>
                  {isPending ? 'Calculating...' : 'Calculate score'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-5">
          <Card>
            <CardHeader>
              <CardTitle>Result</CardTitle>
            </CardHeader>
            <CardContent>
              {error ? (
                <div className="rounded border border-negative-700/30 bg-negative-50 p-3 text-sm text-negative-700">
                  <p className="font-semibold">The assessment could not be completed.</p>
                  <p className="mt-1">{error.message}</p>
                </div>
              ) : data ? (
                <>
                  <CreditScoreGauge score={data.risk_score} band={data.risk_band} />
                  <dl className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 text-sm">
                    <div>
                      <dt className="text-slate-500">Applicant</dt>
                      <dd className="font-medium text-slate-900">{data.applicant_id}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Recommendation</dt>
                      <dd className="font-medium text-slate-900">
                        {data.risk_band === 'low'
                          ? 'Eligible for review'
                          : data.risk_band === 'medium'
                            ? 'Needs manual review'
                            : 'Not recommended'}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-slate-500">Based on</dt>
                      <dd className="font-medium text-slate-900">
                        {data.statement_used ? 'Application form and bank statement' : 'Application form only'}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-sm text-slate-500">No assessment yet. Fill in the form and select Calculate score.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Score factors</CardTitle>
            </CardHeader>
            <CardContent>
              {factors.length > 0 ? (
                <FactorList factors={factors} />
              ) : (
                <p className="text-sm text-slate-500">The factors behind the score appear here after an assessment.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
