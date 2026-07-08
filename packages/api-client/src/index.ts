import {
  errorResponseSchema,
  saveCountRequestSchema,
  saveCountResponseSchema,
  type SaveCountResponse,
} from 'api-schemas';

export type ApiClient = {
  saveCount: (value: number) => Promise<SaveCountResponse>;
};

export const createApiClient = (): ApiClient => {
  return {
    async saveCount(value: number): Promise<SaveCountResponse> {
      const requestPayload = saveCountRequestSchema.parse({ value });

      const response = await fetch(`http://localhost:4000/api/count`, {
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
