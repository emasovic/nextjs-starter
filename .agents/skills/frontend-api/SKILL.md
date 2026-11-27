---
name: frontend-api
description: Implement frontend data fetching, mutations, and authenticated requests between Next.js and the NestJS backend.
---

# Frontend API

Use this skill for frontend calls to the NestJS API, including TanStack Query work.

- Route browser requests through generated SDK/hooks or `src/lib/api-fetch.ts` using the same-origin `/api/backend` BFF.
- Browser sign-in uses the generated `useAuthControllerLoginMutation` hook and a dedicated `/api/backend/auth/login` handler. Generate the browser response type from the user-only projection in the codegen config. The handler keeps the token in an HttpOnly cookie, which the BFF reads server-side to authenticate upstream requests. Clear cached account data in the login mutation's success callback before navigating.
- Use the existing TanStack Query `QueryProvider` for shared error handling. Pass query abort signals through to `apiFetch` for generic requests, and use `meta.suppressToast` for requests that handle their own errors.
- Keep access tokens out of browser-visible payloads, query keys, and logs. Preserve API status codes, relevant headers, path validation, and no-store behavior when changing the BFF.
- When adding error translations, use known backend `errorCode` values as keys and fall back to a human-readable message. Framework errors can omit `errorCode` or supply validation messages as a list.
- NestJS OpenAPI is the contract source. Before adding or changing generated client/controller/service code, inspect the project's generator configuration and generated-file boundaries. Do not hand-edit generated output when the generator owns it.
- When a NestJS endpoint or its request/response schema changes, regenerate the contract and client in order: run `npm run generate:openapi` from `backend/`, then `npm run codegen` from `frontend/`. The frontend generator reads `backend/openapi.json`.
- Use the generated SDK or TanStack Query hooks from `src/modules/codegen/` for operations that have a generated endpoint. Avoid handwritten URL strings through `apiFetch` for those operations; reserve `apiFetch` for generic requests that have no generated operation.
- Import each generated query or mutation hook by name from its domain's `@tanstack/react-query.gen` file (for example, `@/modules/codegen/generated/auth/@tanstack/react-query.gen`). Avoid importing hooks through the `generateHooks` barrel.
- Read `frontend/README.md` for the current request and environment-variable conventions before changing API wiring.
