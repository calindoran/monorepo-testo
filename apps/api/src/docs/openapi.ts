export const createOpenApiSpec = (port: number) => ({
  openapi: '3.0.3',
  info: {
    title: 'monorepo-testo API',
    version: '1.0.0',
    description: 'Express API endpoints for local SQLite-backed testing.',
  },
  servers: [
    {
      url: `http://localhost:${port}`,
      description: 'Local development server',
    },
  ],
  tags: [{ name: 'Health' }, { name: 'Count' }],
  paths: {
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Get API and DB health state',
        responses: {
          200: {
            description: 'Health response',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    ok: { type: 'boolean' },
                    service: { type: 'string' },
                    timestamp: { type: 'string', format: 'date-time' },
                    db: {
                      type: 'object',
                      properties: {
                        driver: { type: 'string', enum: ['sqlite', 'mongo'] },
                        state: { type: 'string' },
                      },
                      required: ['driver', 'state'],
                    },
                  },
                  required: ['ok', 'service', 'timestamp', 'db'],
                },
              },
            },
          },
        },
      },
    },
    '/api/count': {
      post: {
        tags: ['Count'],
        summary: 'Persist a counter value to the database',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  value: { type: 'integer' },
                },
                required: ['value'],
              },
            },
          },
        },
        responses: {
          201: {
            description: 'Count saved',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    id: { type: 'integer' },
                    value: { type: 'integer' },
                    createdAt: { type: 'string', format: 'date-time' },
                  },
                  required: ['id', 'value', 'createdAt'],
                },
              },
            },
          },
          400: {
            description: 'Invalid input',
          },
          500: {
            description: 'Storage not initialized',
          },
          501: {
            description: 'Not implemented for current DB driver mode',
          },
        },
      },
    },
  },
});
