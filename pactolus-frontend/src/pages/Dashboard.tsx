import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { useCreditScore } from '@/hooks/useCreditScore';
import { CreditScoreGauge } from '@/components/CreditScoreGauge';
import { FactorList } from '@/components/FactorList';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DataCreditHero } from '@/components/DataCreditHero';
import { sampleProfiles, type SampleProfileKey } from '@/data/sampleProfiles';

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

export default function Dashboard() {
  const [form, setForm] = useState(defaultForm);
  const { mutate, data, isPending, error } = useCreditScore();

  const loadSampleProfile = (key: SampleProfileKey) => {
    setForm(sampleProfiles[key]);
  };

  const factors = useMemo(() => {
    if (!data?.explainability?.feature_importance) return [];

    const entries = Object.entries(data.explainability.feature_importance)
      .map(([key, value]) => ({
        label: key.replace(/_/g, ' '),
        value,
        description:
          key === 'daily_cash_sales'
            ? 'Income consistency is a strong signal for repayment capacity.'
            : key === 'supplier_invoice_frequency'
              ? 'Regular supplier activity suggests a healthier business cycle.'
              : key === 'telco_topup_amount'
                ? 'Phone usage can reflect transaction activity and stability.'
                : key === 'utility_payment_history'
                  ? 'Utility payments show routine financial discipline.'
                  : key === 'foot_traffic_index'
                    ? 'Customer flow is a useful proxy for commercial activity.'
                    : 'Geographic location influences risk based on local patterns.',
      }))
      .sort((a, b) => b.value - a.value);

    return entries.slice(0, 5);
  }, [data]);

  const updateForm = (field: keyof typeof defaultForm, value: string | number) => {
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
    });
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6">
      <DataCreditHero />

      <header className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Pactolus Engine AI</p>
          <h1 className="text-3xl font-bold text-slate-900">Data Credit overview</h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-2 text-sm font-medium text-brand-700">
          <ShieldCheck className="h-4 w-4" />
          Alternative credit assessment
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <CardTitle>Applicant risk profile</CardTitle>
              <div className="flex flex-wrap gap-2">
                {Object.entries(sampleProfiles).map(([key, profile]) => (
                  <Button
                    key={key}
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => loadSampleProfile(key as SampleProfileKey)}
                  >
                    {profile.applicant_id}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Applicant ID</span>
                <Input
                  value={form.applicant_id}
                  onChange={(event) => updateForm('applicant_id', event.target.value)}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Business sector</span>
                <select
                  value={form.business_sector}
                  onChange={(event) => updateForm('business_sector', event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-brand-500"
                >
                  <option value="colmado">Colmado</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="transport">Transport</option>
                  <option value="retail">Retail</option>
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Daily cash sales</span>
                <Input
                  type="number"
                  value={form.daily_cash_sales}
                  onChange={(event) => updateForm('daily_cash_sales', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Supplier invoice frequency</span>
                <Input
                  type="number"
                  value={form.supplier_invoice_frequency}
                  onChange={(event) => updateForm('supplier_invoice_frequency', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Telco top-up amount</span>
                <Input
                  type="number"
                  value={form.telco_topup_amount}
                  onChange={(event) => updateForm('telco_topup_amount', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Utility payment history</span>
                <Input
                  type="number"
                  value={form.utility_payment_history}
                  onChange={(event) => updateForm('utility_payment_history', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Foot traffic index</span>
                <Input
                  type="number"
                  value={form.foot_traffic_index}
                  onChange={(event) => updateForm('foot_traffic_index', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Income cycle</span>
                <select
                  value={form.income_cycle}
                  onChange={(event) => updateForm('income_cycle', event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 outline-none transition focus:border-brand-500"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Latitude</span>
                <Input
                  type="number"
                  step="0.1"
                  value={form.geo_latitude}
                  onChange={(event) => updateForm('geo_latitude', Number(event.target.value))}
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-700">Longitude</span>
                <Input
                  type="number"
                  step="0.1"
                  value={form.geo_longitude}
                  onChange={(event) => updateForm('geo_longitude', Number(event.target.value))}
                />
              </label>

              <div className="md:col-span-2 flex justify-end">
                <Button type="submit" variant="success" size="lg" disabled={isPending}>
                  {isPending ? 'Assessing...' : 'Check score'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Credit score</CardTitle>
            </CardHeader>
            <CardContent>
              {data ? (
                <>
                  <CreditScoreGauge score={data.risk_score} />
                  <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-2 flex items-center gap-2 text-brand-700">
                      {data.risk_band === 'low' ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
                      <span className="font-semibold uppercase tracking-wide">{data.risk_band} risk</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      {data.risk_band === 'low'
                        ? 'This applicant shows strong signs of business stability and repayment readiness.'
                        : data.risk_band === 'medium'
                          ? 'This profile needs a closer review before approval.'
                          : 'This score indicates elevated risk and should be managed with caution.'}
                    </p>
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                  <Sparkles className="mx-auto mb-3 h-8 w-8 text-brand-500" />
                  Evaluate a borrower to see the risk score.
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Why this score?</CardTitle>
            </CardHeader>
            <CardContent>
              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  <p className="font-semibold">There was a problem while retrieving the risk assessment.</p>
                  <p className="mt-1">{error instanceof Error ? error.message : 'Please check the backend connection and try again.'}</p>
                </div>
              ) : factors.length > 0 ? (
                <FactorList factors={factors} />
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-500">
                  The main reasons behind the score will appear here.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
