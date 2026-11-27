"use client";

import { Form, FormInput, FormSubmitButton } from "@/components/form";
import { Translated } from "@/components/translated";
import { useZodForm } from "@/hooks/use-zod-form";
import { useAuthControllerForgotPasswordMutation } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  createForgotPasswordSchema,
  type ForgotPasswordValues,
} from "./password-reset.schema";

export function ForgotPasswordForm() {
  const t = useTranslations("password-reset");
  const form = useZodForm(createForgotPasswordSchema(t), {
    defaultValues: { email: "" },
  });
  const requestMutation = useAuthControllerForgotPasswordMutation({
    onSuccess: () => toast.success(t("request-success")),
  });

  function requestPasswordReset(values: ForgotPasswordValues) {
    requestMutation.mutate({ body: values });
  }

  return (
    <Form
      methods={form}
      onSubmit={requestPasswordReset}
      className="mt-8 grid gap-5"
    >
      <FormInput
        name="email"
        type="email"
        label={t("email-label")}
        autoComplete="email"
        required
      />

      <Translated
        component={FormSubmitButton}
        namespace="password-reset"
        renderTranslation={(t) => t("request-submit")}
        isPending={requestMutation.isPending}
      />
    </Form>
  );
}
