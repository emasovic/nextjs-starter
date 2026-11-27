import * as z from "zod";

type PasswordResetTranslator = (
  key: "email-invalid" | "password-short" | "password-mismatch",
) => string;

export function createForgotPasswordSchema(t: PasswordResetTranslator) {
  return z.object({
    email: z.email(t("email-invalid")).trim().max(254),
  });
}

export function createResetPasswordSchema(t: PasswordResetTranslator) {
  return z
    .object({
      password: z
        .string()
        .min(12, t("password-short"))
        .max(1024, t("password-short")),
      confirmation: z.string(),
    })
    .refine((values) => values.password === values.confirmation, {
      path: ["confirmation"],
      message: t("password-mismatch"),
    });
}

export type ForgotPasswordValues = z.output<
  ReturnType<typeof createForgotPasswordSchema>
>;
export type ResetPasswordValues = z.output<
  ReturnType<typeof createResetPasswordSchema>
>;
