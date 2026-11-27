---
name: frontend-ui
description: Build and maintain Plava Zona UI components, React Hook Form adapters, and Storybook stories using the shared shadcn Base UI design system.
---

# Frontend UI

Use this skill for reusable controls, page UI, forms, and the Storybook catalog in `frontend/`.

- Treat `frontend/components.json` as the source for shadcn configuration: Base Nova style, Base UI primitives, Tailwind CSS, and Lucide icons. Prefer `npx shadcn@latest add <component>` for shadcn components, then adapt the generated component only when needed.
- Reuse `src/components/ui/` primitives. Do not create a custom UI primitive when the matching shadcn component exists. Keep native elements only where the shadcn component is intentionally a styled native element, such as `Textarea`.
- Keep components for a compound primitive in its own folder, split component wrappers into focused files, and export them through that folder's `index.ts`. Existing consumers should import from the folder barrel.
- Keep form-specific adapters in `src/components/form/`, named with the `Form` prefix. They should encapsulate React Hook Form bindings so consuming screens do not need `Controller` for each field.
- Use `useZodForm` from `src/hooks/use-zod-form.ts` for Zod-backed forms and reuse the accessible shadcn field layout, labels, descriptions, and errors.
- Whenever a screen has a form, compose it with the shared `Form`, `FormInput`, `FormSelect`, `FormTextarea`, and `FormSubmitButton` components as appropriate. Avoid raw `<form>` and native input markup when the shared form components cover the interaction.
- Render localized content through `Translated` from `src/components/translated`; it creates the selected component and uses the translated content as its children. It defaults to `Typography`. Pass only `namespace` and use the translator injected into `renderTranslation` instead of initializing `useTranslations` for that JSX. Pass alternate component props directly to `Translated` alongside `component`, such as `variant`, `className`, `href`, or `onClick`.
- Use `Translated` for localized JSX text, including button children and links. For form labels and descriptions, pass strings from `useTranslations` to the shared form adapters so `FieldLabel` and `FieldDescription` provide their intended structure and styling. Use `useTranslations` directly when an API requires a string, such as validation messages, toast messages, form labels, or accessibility attributes.
- Use `Typography` for non-localized text blocks and headings. Set its `component` prop to preserve the required semantic element instead of writing raw `<p>`, heading, or text-only `<span>` markup.
- Check whether a component must be a Client Component before adding `"use client"`; keep server-compatible UI server-rendered.

## Storybook

- Colocate component stories as `<component>.stories.tsx` and keep shared design tokens and typography examples in `src/stories/foundations.stories.tsx`. Use `Meta` and `StoryObj` from `@storybook/nextjs-vite`. Update the relevant story when a component gains a new variant, element state, or interaction worth reviewing in isolation.
- Use the app's components and semantic Tailwind tokens in stories. The shared `.storybook/preview.tsx` loads the app stylesheet, local fonts, and English messages. Keep stories that fetch data runnable without the backend by mocking responses at the HTTP boundary in colocated `.mock` files.
- Keep `.storybook` explicitly included in `tsconfig.json` so the preview can use the app's stylesheet declarations. Keep Tailwind processing in `.storybook/main.ts` through `@tailwindcss/vite`.
- Use `npm run storybook` to review stories in the browser and `npm run build-storybook` to verify changes to the catalog or its configuration.
