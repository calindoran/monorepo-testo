import {
  errorResponseSchema,
  saveCountRequestSchema,
  saveCountResponseSchema,
  type SaveCountResponse,
} from 'api-schemas';

export type ApiClient = {
  saveCount: (value: number) => Promise<SaveCountResponse>;
};

export const createApiClient = (baseUrl: string): ApiClient => {
  const normalizedBaseUrl = baseUrl.replace(/\/$/, '');

  return {
    async saveCount(value: number): Promise<SaveCountResponse> {
      const requestPayload = saveCountRequestSchema.parse({ value });

      const response = await fetch(`${normalizedBaseUrl}/api/count`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestPayload),
      });

      const rawBody = await response.json().catch(() => null);

      if (!response.ok) {
        const parsedError = errorResponseSchema.safeParse(rawBody);
        const message = parsedError.success
          ? parsedError.data.error
          : `Unexpected error payload: ${JSON.stringify(rawBody)}`;

        throw new Error(`Failed to save count (${response.status}): ${message}`);
      }

      return saveCountResponseSchema.parse(rawBody);
    },
  };
};
