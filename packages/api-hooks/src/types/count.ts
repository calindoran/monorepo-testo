import type { SaveCountResponse } from 'api-schemas';
import type { UseMutationOptions } from '@tanstack/react-query';

export type UseSaveCountMutationOptions = {
  baseUrl?: string;
  mutation?: Omit<UseMutationOptions<SaveCountResponse, Error, number>, 'mutationFn'>;
};
