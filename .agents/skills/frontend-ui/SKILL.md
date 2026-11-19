---
name: frontend-ui
description: Create or change UI components and forms in the Plava Zona frontend using its shadcn Base UI and React Hook Form conventions.
---

# Frontend UI

Use this skill for reusable controls, page UI, and forms in `frontend/`.

- Treat `frontend/components.json` as the source for shadcn configuration: Base Nova style, Base UI primitives, Tailwind CSS, and Lucide icons. Prefer `npx shadcn@latest add <component>` for shadcn components, then adapt the generated component only when needed.
- Reuse `src/components/ui/` primitives. Do not create a custom UI primitive when the matching shadcn component exists. Keep native elements only where the shadcn component is intentionally a styled native element, such as `Textarea`.
- Keep components for a compound primitive in its own folder, split component wrappers into focused files, and export them through that folder's `index.ts`. Existing consumers should import from the folder barrel.
- Keep form-specific adapters in `src/components/form/`, named with the `Form` prefix. They should encapsulate React Hook Form bindings so consuming screens do not need `Controller` for each field.
- Use `useZodForm` from `src/hooks/use-zod-form.ts` for Zod-backed forms and reuse the accessible shadcn field layout, labels, descriptions, and errors.
- Check whether a component must be a Client Component before adding `"use client"`; keep server-compatible UI server-rendered.
