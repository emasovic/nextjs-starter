---
name: frontend-api
description: Implement frontend data fetching, mutations, and authenticated requests between Next.js and the NestJS backend.
---

# Frontend API

Use this skill for frontend calls to the NestJS API, including TanStack Query work.

- Route browser requests through `src/lib/api-fetch.ts` and the same-origin `/api/backend/[...path]` BFF handler. Avoid calling the NestJS host directly from browser code.
- The BFF reads the `access_token` HttpOnly cookie using server-only helpers and forwards it as a bearer token. Never expose the token to client components, JavaScript-readable storage, query keys, or logs.
- Use TanStack Query via the existing `QueryProvider`. Its default query function treats the first query-key item as the API path; pass the query abort signal through to `apiFetch` and use `meta.suppressToast` only when a request should opt out of the default error toast.
- Preserve API status codes and relevant headers when changing the BFF. Keep path validation and no-store behavior for upstream requests.
- NestJS OpenAPI is the contract source. Before adding or changing generated client/controller/service code, inspect the project's generator configuration and generated-file boundaries. Do not hand-edit generated output when the generator owns it.
- Read `frontend/README.md` for the current request and environment-variable conventions before changing API wiring.
