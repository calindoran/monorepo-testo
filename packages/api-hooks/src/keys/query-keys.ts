import { normalizeBaseUrl } from '../config/base-url.js';

export const apiQueryKeys = {
  health: (baseUrl?: string) => ['api', 'health', normalizeBaseUrl(baseUrl)] as const,
};
