"use client";

import { Form, FormInput, FormSubmitButton } from "@/components/form";
import { Translated } from "@/components/translated";
import { useZodForm } from "@/hooks/use-zod-form";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthControllerResetPasswordMutation } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  createResetPasswordSchema,
  type ResetPasswordValues,
} from "./password-reset.schema";

export function ResetPasswordForm({ token }: { token?: string }) {
  const t = useTranslations("password-reset");
  const router = useRouter();
  const form = useZodForm(createResetPasswordSchema(t), {
    defaultValues: { password: "", confirmation: "" },
  });
  const resetMutation = useAuthControllerResetPasswordMutation({
    onSuccess: () => {
      toast.success(t("reset-success"));
      router.replace("/login");
    },
  });

  function resetPassword(values: ResetPasswordValues) {
    if (!token) {
      return;
    }

    resetMutation.mutate({ body: { token, password: values.password } });
  }

  if (!token) {
    return (
      <div className="mt-8 grid gap-4">
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("invalid-link")}
          variant="small"
          className="text-muted-foreground"
        />
        <Translated
          component={Link}
          href="/forgot-password"
          namespace="password-reset"
          renderTranslation={(translate) => translate("request-another-link")}
          variant="small"
          className="text-primary underline underline-offset-4"
        />
      </div>
    );
  }

  return (
    <Form methods={form} onSubmit={resetPassword} className="mt-8 grid gap-5">
      <FormInput
        name="password"
        type="password"
        label={t("password-label")}
        autoComplete="new-password"
        required
      />
      <FormInput
        name="confirmation"
        type="password"
        label={t("confirmation-label")}
        autoComplete="new-password"
        required
      />
      <Translated
        component={FormSubmitButton}
        isPending={resetMutation.isPending}
        namespace="password-reset"
        renderTranslation={(translate) => translate("reset-submit")}
      />
    </Form>
  );
}
