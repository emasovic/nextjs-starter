---
name: frontend-pages
description: Build or change pages, layouts, routing, and client/server boundaries in the Plava Zona Next.js frontend.
---

# Frontend pages

Use this skill for page and routing work in `frontend/`.

- Follow `frontend/AGENTS.md`. This project uses Next.js 16, whose APIs may differ from older examples. Before writing Next-specific code, read the relevant installed guide under `frontend/node_modules/next/dist/docs/`.
- Use the App Router under `frontend/src/app/[locale]/`. Keep components as Server Components unless they need client state, browser APIs, event handlers, or a client-only library.
- Next.js does not require one project architecture. Use a hybrid route-and-feature structure: keep route entry points and URL-specific composition under `src/app/[locale]/`, and put substantial domain code under `src/features/<feature>/`.
- Keep small pieces used by only one route colocated with that route. Promote code into a feature when it has meaningful domain behavior, is used across routes, or benefits from a clear feature boundary. Do not create empty feature folders in advance.
- Keep broadly shared primitives in `src/components/ui/`, site-wide layout components in `src/components/`, and cross-feature infrastructure in `src/lib/` or the existing specialized folders. Keep page files focused on assembling the route and its feature components.
- Use route groups such as `(marketplace)` only when they clarify route organization or shared layouts; they do not appear in the URL. Do not add route groups just to imitate the feature folder structure.
- The product is about discovering and participating in real-world experiences in Belgrade. Preserve that product language and avoid generic event-listing framing; consult `project_context.md` when a feature decision depends on product intent.
- Use the existing global styles and shadcn components. Do not introduce another component library or hand-build replacements for available UI primitives.
- Keep routes locale-aware through `src/i18n/routing.ts` and `src/i18n/navigation.ts`; avoid hard-coded locale paths in links.
- Keep route and component code inside `frontend/src/` and follow the established alias imports (`@/`).
