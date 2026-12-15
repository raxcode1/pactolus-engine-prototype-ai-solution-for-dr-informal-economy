import { useMutation, useQuery } from '@tanstack/react-query';
import {
  apiService,
  type CreditAssessmentPayload,
  type CreditAssessmentResponse,
  type StatementAnalysis,
} from '@/services/api';

function errorMessage(error: any, fallback: string): string {
  const detail = error?.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  return error?.message || fallback;
}

export function useHealthCheck() {
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const { data } = await apiService.healthCheck();
      return data;
    },
  });
}

export function useCreditScore() {
  return useMutation<
    CreditAssessmentResponse,
    Error,
    CreditAssessmentPayload
  >({
    mutationFn: async (payload) => {
      try {
        const { data } = await apiService.assessCredit(payload);
        return data;
      } catch (error: any) {
        throw new Error(errorMessage(error, 'The risk assessment service is currently unavailable.'));
      }
    },
  });
}

export function useAnalyzeStatement() {
  return useMutation<StatementAnalysis, Error, File>({
    mutationFn: async (file) => {
      try {
        const { data } = await apiService.analyzeStatement(file);
        return data;
      } catch (error: any) {
        throw new Error(errorMessage(error, 'The statement could not be read right now.'));
      }
    },
  });
}
