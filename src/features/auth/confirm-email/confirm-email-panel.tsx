"use client";

import { Form, FormInput, FormSubmitButton } from "@/components/form";
import { Translated } from "@/components/translated";
import { Button } from "@/components/ui/button";
import { useZodForm } from "@/hooks/use-zod-form";
import { useRouter } from "@/i18n/navigation";
import {
  useAuthControllerConfirmEmailMutation,
  useAuthControllerResendConfirmationMutation,
} from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  createConfirmationEmailSchema,
  type ConfirmationEmailValues,
} from "./confirm-email.schema";

export function ConfirmEmailPanel({ token }: { token?: string }) {
  const router = useRouter();
  const t = useTranslations("confirmation");
  const schema = createConfirmationEmailSchema(t);
  const resendForm = useZodForm(schema, {
    defaultValues: { email: "" },
  });
  const confirmMutation = useAuthControllerConfirmEmailMutation({
    onSuccess: () => {
      router.push("/login");
      toast.success(t("success"));
    },
  });
  const resendMutation = useAuthControllerResendConfirmationMutation({
    onSuccess: () => toast.success(t("resent")),
  });
  function confirmEmail() {
    if (!token) {
      return;
    }

    confirmMutation.mutate({ body: { token } });
  }

  function resendConfirmation(values: ConfirmationEmailValues) {
    resendMutation.mutate({ body: values });
  }

  const showResendForm = !token || confirmMutation.isError;

  return (
    <div className="mt-8 grid gap-5">
      {!showResendForm ? (
        <>
          <Translated
            namespace="confirmation"
            variant="small"
            className="text-muted-foreground"
            renderTranslation={(translate) => translate("ready")}
          />
          <Translated
            component={Button}
            namespace="confirmation"
            renderTranslation={(translate) =>
              translate(confirmMutation.isPending ? "confirming" : "confirm")
            }
            onClick={confirmEmail}
            disabled={confirmMutation.isPending}
          />
        </>
      ) : (
        <>
          <Translated
            namespace="confirmation"
            variant="small"
            className="text-muted-foreground"
            renderTranslation={(translate) => translate("request-prompt")}
          />
          <Form
            methods={resendForm}
            onSubmit={resendConfirmation}
            className="grid gap-3"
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
              namespace="confirmation"
              renderTranslation={(translate) => translate("resend")}
              isPending={resendMutation.isPending}
            />
          </Form>
        </>
      )}
    </div>
  );
}
