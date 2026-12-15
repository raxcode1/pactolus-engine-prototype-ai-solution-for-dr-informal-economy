import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8001',
  headers: {
    'Content-Type': 'application/json',
  },
});

export type CreditAssessmentPayload = {
  applicant_id: string;
  daily_cash_sales: number;
  supplier_invoice_frequency: number;
  telco_topup_amount: number;
  utility_payment_history: number;
  foot_traffic_index: number;
  geo_latitude: number;
  geo_longitude: number;
  business_sector: string;
  income_cycle: string;
  statement?: StatementScoreInput | null;
};

export type StatementScoreInput = {
  average_daily_income: number;
  income_stability: number;
};

export type CreditAssessmentResponse = {
  applicant_id: string;
  risk_score: number;
  risk_band: 'low' | 'medium' | 'high';
  explainability: {
    score: number;
    feature_importance: Record<string, number>;
  };
  statement_used: boolean;
};

export type StatementTransaction = {
  date: string;
  description: string;
  amount: number;
  balance: number;
  counts_as_income: boolean;
};

export type StatementSignals = {
  period_days: number;
  transaction_count: number;
  total_deposits: number;
  total_withdrawals: number;
  income_deposits: number;
  excluded_deposits: number;
  average_daily_income: number;
  income_stability: number;
  active_income_days_ratio: number;
  average_daily_net_flow: number;
  lowest_balance: number;
  days_below_zero: number;
  balance_mismatches: number;
  usable_for_scoring: boolean;
};

export type StatementAnalysis = {
  account_holder: string | null;
  account_last4: string | null;
  currency: string;
  period_start: string;
  period_end: string;
  opening_balance: number | null;
  closing_balance: number | null;
  signals: StatementSignals;
  warnings: string[];
  transactions: StatementTransaction[];
};

export const apiService = {
  assessCredit: (payload: CreditAssessmentPayload) =>
    api.post<CreditAssessmentResponse>('/api/v1/credit/assess', payload),
  analyzeStatement: (file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post<StatementAnalysis>('/api/v1/statements/analyze', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  healthCheck: () => api.get('/health'),
};

export default api;
