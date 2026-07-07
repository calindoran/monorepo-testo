import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { healthResponseSchema, type HealthResponse } from 'api-schemas';
import { normalizeBaseUrl } from '../config/base-url.js';
import { apiQueryKeys } from '../keys/query-keys.js';
import type { UseHealthQueryOptions } from '../types/health.js';

const fetchHealth = async (baseUrl?: string): Promise<HealthResponse> => {
  const response = await fetch(`${normalizeBaseUrl(baseUrl)}/api/health`);

  if (!response.ok) {
    throw new Error(`Health check failed: ${response.status}`);
  }

  const body = await response.json();
  return healthResponseSchema.parse(body);
};

export const useHealthQuery = (options?: UseHealthQueryOptions): UseQueryResult<HealthResponse, Error> => {
  return useQuery({
    queryKey: apiQueryKeys.health(options?.baseUrl),
    queryFn: () => fetchHealth(options?.baseUrl),
    refetchInterval: options?.refetchInterval ?? 10000,
    enabled: options?.enabled,
  });
};
