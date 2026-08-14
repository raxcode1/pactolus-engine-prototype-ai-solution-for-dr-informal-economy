import { useMutation, useQuery } from '@tanstack/react-query';
import { apiService, type CreditAssessmentPayload, type CreditAssessmentResponse } from '@/services/api';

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
        const message =
          error?.response?.data?.detail ||
          error?.message ||
          'The risk assessment service is currently unavailable.';
        throw new Error(message);
      }
    },
  });
}
