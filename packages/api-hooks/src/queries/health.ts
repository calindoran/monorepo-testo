import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { healthResponseSchema, type HealthResponse } from 'api-schemas';
import type { UseHealthQueryOptions } from '../types/health.js';

const fetchHealth = async (): Promise<HealthResponse> => {
  const response = await fetch(`http://localhost:4000/api/health`);

  if (!response.ok) {
    throw new Error(`Health check failed: ${response.status}`);
  }

  const body = await response.json();
  return healthResponseSchema.parse(body);
};

export const useHealthQuery = (
  options?: UseHealthQueryOptions,
): UseQueryResult<HealthResponse, Error> => {
  return useQuery({
    queryKey: ['health'],
    queryFn: () => fetchHealth(),
    refetchInterval: options?.refetchInterval ?? 10000,
    enabled: options?.enabled,
  });
};
