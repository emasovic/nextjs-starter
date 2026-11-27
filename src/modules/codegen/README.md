# Code generation

This module keeps OpenAPI-based frontend generation in separate submodules:

- `generate-api` creates TypeScript API services and types with the Hey API
  Next.js client.
- `generate-hooks` creates React Query query and mutation functions from the
  same OpenAPI document.

Each OpenAPI tag generates a separate domain folder containing its services,
types, and React Query functions. The shared HTTP client runtime is stored once
under `generated/shared`. Run `npm run codegen` from the frontend directory
after updating the backend OpenAPI document. The `generate-api` and
`generate-hooks` entry points are updated automatically from the OpenAPI tags.
