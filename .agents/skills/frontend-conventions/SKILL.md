---
name: frontend-conventions
description: Apply and maintain naming, React Compiler, and styling conventions in the Plava Zona frontend.
---

# Frontend conventions

Use these conventions when creating or refactoring code in `frontend/`. Apply them to the touched code without renaming unrelated files just for consistency.

## File and folder names

- Use lowercase kebab-case for folders and source files, such as `language-switcher.tsx`, `use-zod-form.ts`, and `components/ui/select/`.
- Follow framework-required filenames for Next.js App Router files (`page.tsx`, `layout.tsx`, `route.ts`) and its dynamic route segment syntax (`[locale]`).
- Keep exactly one React component per file; avoid defining several components in the same module, including small helper components. Put related components in a named folder and expose the supported public API through `index.ts` when consumers should import from the folder.
- Name colocated tests after their subject, such as `page.test.tsx`.

## Readability and responsibility

- Render localized JSX through `Translated` from `src/components/translated`. It creates the requested component and passes the translated content as its children. It defaults to `Typography`. Pass the namespace and use the translator injected into `renderTranslation` instead of initializing `useTranslations` for translated JSX; pass component props such as `variant`, `className`, `href`, or `onClick` directly to `Translated`.
- Use `useTranslations` directly when an API needs a string, including validation messages, toast content, form labels and descriptions, and accessibility attributes. Avoid rendering `t(...)` directly as JSX text. Use `Typography` for non-localized text blocks.
- Optimize code for readability first. Prefer clear names, straightforward control flow, and explicit steps over compressed expressions, clever abstractions, or premature optimization.
- Put `return` statements on their own lines inside braced blocks. Avoid inline returns such as `if (!value) return;`; simple expression-bodied arrow callbacks are fine when they do not use a `return` statement.
- Keep each file focused on one clear responsibility. Split large components and complex logic into smaller components, hooks, or focused modules; do not keep unrelated helpers or responsibilities together just to reduce the file count.
- Keep utility modules cohesive: group helpers by domain or purpose, and split unrelated utilities into separate files instead of growing a catch-all `utils` module. Keep a helper close to its only consumer until it is genuinely shared.
- Keep form validation schemas outside component files in colocated `*.schema.ts` files. For localized validation messages, accept a typed translation function or translated messages as schema factory arguments; keep React hooks in component or hook files.
- Extract logic when doing so makes behavior easier to understand, reuse, or change. Avoid both monolithic files and unnecessary fragmentation into tiny files with no meaningful responsibility of their own.
- Keep UI rendering, stateful behavior, and data/API work separated where that improves clarity. Use a custom hook for reusable client-side behavior and a focused library module for shared non-UI logic.

## Identifiers

- Use `PascalCase` for React component functions, component types, and TypeScript type aliases or interfaces.
- Use `camelCase` for variables, functions, hooks, props, object properties, and ordinary constants. Custom hooks start with `use`; booleans should read clearly as predicates (for example, `isLoading`, `hasAccess`, or `canSubmit`).
- Use `UPPER_SNAKE_CASE` only for true module-level constants whose values are fixed configuration, not as a blanket rule for every `const` binding.
- Prefer descriptive names that communicate domain meaning. Reuse established product terms such as experience, occurrence, and participation; do not collapse them into a generic `event` name.
- Avoid repeating raw string literals for domain values, configuration, or other meaningful identifiers. Define a named constant or TypeScript enum and reuse it; use literal strings directly when an API, framework, or component prop expects a predefined value (for example, a `type="email"` prop). Keep user-facing copy in the existing localization/message system rather than extracting ordinary copy into constants or enums.

## React Compiler

- React Compiler is enabled through `reactCompiler: true` in `frontend/next.config.ts`. Write ordinary idiomatic React and let the compiler handle routine memoization.
- Do not add `useMemo`, `useCallback`, or `React.memo` by default. Add manual memoization when it is needed for semantics or supported by a measured performance issue, not preemptively.
- Treat React Compiler and React Hooks lint diagnostics as actionable. Keep render pure, do not read or mutate refs during render, and do not silence a compiler-related lint rule without a documented reason.
- Preserve component and hook patterns the compiler can analyze; avoid dynamic hook calls and mutations during render.

## Styling

- Use the project's Tailwind CSS utilities and shadcn Base Nova components. Follow `frontend/components.json` and the `frontend-ui` skill for component selection and structure.
- Use design tokens from `src/app/globals.css` (for example, semantic color utilities such as `bg-background`, `text-foreground`, and `border-border`) instead of hard-coded palette values.
- Use `cn` to combine a component's default classes with caller-provided `className` values. Keep conditional styling declarative with class utilities and variants.
- Do not use inline styles (`style` props) in React components. Express styling with Tailwind utilities, component variants, or CSS classes and variables; add shared CSS when a value cannot be represented cleanly with utilities.
- Let Prettier and `prettier-plugin-tailwindcss` order Tailwind classes; don't manually fight the formatter.
- Prefer responsive and state variants in utility classes. Add or change global CSS only for shared tokens, base styles, or behavior that is awkward to express with utilities. Avoid one-off inline styles when a class or CSS variable is appropriate.
