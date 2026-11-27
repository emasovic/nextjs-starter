"use client";

import { Form, FormInput, FormSubmitButton } from "@/components/form";
import { Translated } from "@/components/translated";
import { useZodForm } from "@/hooks/use-zod-form";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useAuthControllerRegisterMutation } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  createRegisterFormSchema,
  type RegisterFormValues,
} from "./register-form.schema";

export function RegisterForm({
  className = "mt-6 grid gap-4",
}: {
  className?: string;
}) {
  const t = useTranslations("registration");
  const [confirmationSent, setConfirmationSent] = useState<boolean | null>(
    null,
  );
  const registerMutation = useAuthControllerRegisterMutation();
  const schema = createRegisterFormSchema(t);
  const form = useZodForm(schema, {
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmation: "",
    },
  });

  function register(values: RegisterFormValues) {
    registerMutation.mutate(
      {
        body: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          password: values.password,
        },
      },
      {
        onSuccess: (result) => {
          form.reset();
          setConfirmationSent(result.confirmationEmailSent);
        },
      },
    );
  }

  if (confirmationSent !== null) {
    return (
      <Translated
        namespace="registration"
        renderTranslation={(translate) =>
          translate.rich(
            confirmationSent
              ? "confirmation-sent"
              : "confirmation-delivery-failed",
            {
              resendLink: (chunks) => (
                <Link
                  href="/confirm-email"
                  className="text-primary underline underline-offset-4"
                >
                  {chunks}
                </Link>
              ),
            },
          )
        }
        role="status"
        variant="small"
        className="mt-8 rounded-lg border p-4"
      />
    );
  }

  return (
    <Form
      methods={form}
      onSubmit={register}
      className={cn("@container", className)}
    >
      <div className="grid gap-5 @xs:grid-cols-2">
        <FormInput
          name="firstName"
          label={t("first-name-label")}
          autoComplete="given-name"
          required
        />
        <FormInput
          name="lastName"
          label={t("last-name-label")}
          autoComplete="family-name"
          required
        />
      </div>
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
        autoComplete="new-password"
        description={t("password-hint")}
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
        isPending={registerMutation.isPending}
        namespace="registration"
        renderTranslation={(translate) => translate("submit")}
        className="mt-1 w-full"
      />
    </Form>
  );
}
