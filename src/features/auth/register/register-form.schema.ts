import * as z from "zod";

type RegisterFormTranslationKey =
  "name-required" | "email-invalid" | "password-short" | "password-mismatch";

type RegisterFormTranslator = (key: RegisterFormTranslationKey) => string;

export function createRegisterFormSchema(t: RegisterFormTranslator) {
  return z
    .object({
      firstName: z.string().trim().min(1, t("name-required")),
      lastName: z.string().trim().min(1, t("name-required")),
      email: z.email(t("email-invalid")),
      password: z.string().min(12, t("password-short")).max(1024),
      confirmation: z.string(),
    })
    .refine((values) => values.password === values.confirmation, {
      message: t("password-mismatch"),
      path: ["confirmation"],
    });
}

export type RegisterFormValues = z.output<
  ReturnType<typeof createRegisterFormSchema>
>;
