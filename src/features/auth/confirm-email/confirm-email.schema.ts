import * as z from "zod";

type ConfirmationEmailTranslationKey = "email-invalid";
type ConfirmationEmailTranslator = (
  key: ConfirmationEmailTranslationKey,
) => string;

export function createConfirmationEmailSchema(t: ConfirmationEmailTranslator) {
  return z.object({ email: z.email(t("email-invalid")) });
}

export type ConfirmationEmailValues = z.output<
  ReturnType<typeof createConfirmationEmailSchema>
>;
