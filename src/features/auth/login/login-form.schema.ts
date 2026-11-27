import * as z from "zod";

type LoginFormTranslationKey = "email-invalid" | "password-short";

type LoginFormTranslator = (key: LoginFormTranslationKey) => string;

export function createLoginFormSchema(t: LoginFormTranslator) {
  return z.object({
    email: z.email(t("email-invalid")),
    password: z.string().min(12, t("password-short")).max(1024),
  });
}

export type LoginFormValues = z.output<
  ReturnType<typeof createLoginFormSchema>
>;
