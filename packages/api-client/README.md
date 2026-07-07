# api-client

Shared API client package for workspace apps.

It uses shared Zod contracts from `api-schemas` to validate request and response payloads.

## Usage

```ts
import { createApiClient } from 'api-client';

const api = createApiClient('http://localhost:4000');
await api.saveCount(3);
```

## API

- `createApiClient(baseUrl)`
- `saveCount(value)` stores a count through `POST /api/count`
