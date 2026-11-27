"use client";

import { Form, FormInput, FormSubmitButton } from "@/components/form";
import { Translated } from "@/components/translated";
import { useZodForm } from "@/hooks/use-zod-form";
import { useRouter } from "@/i18n/navigation";
import { useAuthControllerLoginMutation } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import {
  createLoginFormSchema,
  type LoginFormValues,
} from "./login-form.schema";

export function LoginForm({
  onSuccess,
  className = "mt-8 grid gap-5",
}: {
  onSuccess?: () => void;
  className?: string;
}) {
  const t = useTranslations("login");
  const router = useRouter();
  const queryClient = useQueryClient();
  const loginMutation = useAuthControllerLoginMutation({
    gcTime: 0,
    meta: { errorFallback: t("request-error") },
    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.removeQueries();
    },
  });
  const schema = createLoginFormSchema(t);
  const form = useZodForm(schema, {
    defaultValues: { email: "", password: "" },
  });

  function login(values: LoginFormValues) {
    loginMutation.mutate(
      { body: values },
      {
        onSuccess: () => {
          if (onSuccess) {
            onSuccess();
          } else {
            router.replace("/app");
          }
        },
      },
    );
  }

  return (
    <Form methods={form} onSubmit={login} className={className}>
      <FormInput
        name="email"
        type="email"
        label={t("email-label")}
        autoComplete="email"
        required
      />
      <FormInput
        name="password"
        type="password"
        label={t("password-label")}
        autoComplete="current-password"
        required
      />
      <Translated
        component={FormSubmitButton}
        namespace="login"
        renderTranslation={(translate) => translate("submit")}
        className="mt-1 w-full"
        isPending={loginMutation.isPending}
      />
    </Form>
  );
}
