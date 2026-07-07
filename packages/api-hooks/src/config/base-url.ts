const defaultBaseUrl = 'http://localhost:4000';

export const normalizeBaseUrl = (baseUrl?: string): string => (baseUrl ?? defaultBaseUrl).replace(/\/$/, '');
