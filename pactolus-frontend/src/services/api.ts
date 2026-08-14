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
};

export type CreditAssessmentResponse = {
  applicant_id: string;
  risk_score: number;
  risk_band: 'low' | 'medium' | 'high';
  explainability: {
    score: number;
    feature_importance: Record<string, number>;
  };
};

export const apiService = {
  assessCredit: (payload: CreditAssessmentPayload) =>
    api.post<CreditAssessmentResponse>('/api/v1/credit/assess', payload),
  healthCheck: () => api.get('/health'),
};

export default api;
