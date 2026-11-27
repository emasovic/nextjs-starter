This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/[locale]/page.tsx`. The page auto-updates as you edit the file.

## Design system

Run `npm run storybook` and open [localhost:6006](http://localhost:6006) to browse the Grounded palette, typography, spacing, component states, and scrollable dialogs. Storybook loads the app stylesheet and local fonts and runs independently of the backend.

Run `npm run build-storybook` to generate the static catalog in `storybook-static/`.

## Languages

The app supports Serbian (Latin script) and English. `/` selects from the browser language when possible and falls back to Serbian; the explicit routes are `/sr` and `/en`. Update the dictionaries in `src/messages/` when adding or changing UI copy.

## NestJS API

Copy `.env.example` to `.env.local`. Set `NEST_API_URL` to the NestJS API base URL, including its global prefix (for example, `http://localhost:3001/api`). Set `NEXT_PUBLIC_API_BASE_URL` to the same-origin frontend API proxy path (default `/api/backend`) so generated requests use the BFF and its HttpOnly cookie handling.

Client requests use `apiFetch("/experiences")` or a TanStack Query key such as `queryKey: ["/experiences"]`. The browser calls the same-origin `/api/backend` route; that route reads the `access_token` HttpOnly cookie and forwards it to NestJS as a bearer token. Public API requests are forwarded without an Authorization header when no token is set.

The generated browser login mutation calls `POST /api/backend/auth/login`. The dedicated handler sets the HttpOnly cookie and returns the signed-in user. Code generation uses this browser response shape and reuses the NestJS request schema. The login form clears cached account data before navigating to the signed-in app. `POST /api/auth/logout` clears the cookie.

## Forms

Use `useZodForm` for Zod validation and the `Form*` components for accessible RHF fields. They connect the shadcn UI components to React Hook Form internally, so screens do not need to use `Controller` directly.

```tsx
"use client";

import * as z from "zod";
import {
  Form,
  FormInput,
  FormSubmitButton,
  FormTextarea,
} from "@/components/form";
import { useZodForm } from "@/hooks/use-zod-form";

const schema = z.object({
  title: z.string().min(5),
  description: z.string().min(20),
});

async function saveExperience(values: z.output<typeof schema>) {
  console.log(values);
}

export function ExperienceForm() {
  const form = useZodForm(schema, {
    defaultValues: { title: "", description: "" },
  });

  return (
    <Form methods={form} onSubmit={(values) => saveExperience(values)}>
      <FormInput name="title" label="Title" />
      <FormTextarea name="description" label="Description" />
      <FormSubmitButton>Save experience</FormSubmitButton>
    </Form>
  );
}
```

Form-specific components live in `src/components/form/`. Base shadcn controls remain in `src/components/ui/` for use outside forms.

## Pre-commit checks

This frontend is a separate Git repository. Husky runs `npm run precommit` before commits and pushes. The shared `scripts/precommit.sh` runs ESLint, TypeScript type checking, and the npm dependency audit, printing a heading before each check and stopping on the first failure. The audit reports all advisories but blocks only high or critical vulnerabilities. Run `npm run prepare` from this directory after initializing Git if the hook has not been registered yet.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
