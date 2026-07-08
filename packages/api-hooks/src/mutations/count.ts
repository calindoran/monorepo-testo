import { useMutation, type UseMutationResult } from '@tanstack/react-query';
import { createApiClient } from 'api-client';
import type { SaveCountResponse } from 'api-schemas';
import type { UseSaveCountMutationOptions } from '../types/count.js';

export const useSaveCountMutation = (
  options?: UseSaveCountMutationOptions,
): UseMutationResult<SaveCountResponse, Error, number> => {
  const client = createApiClient();

  return useMutation({
    mutationFn: (value: number) => client.saveCount(value),
    ...options?.mutation,
  });
};
