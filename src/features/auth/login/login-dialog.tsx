"use client";

import { useState, type ReactElement } from "react";
import { AppDialog } from "@/components/dialog";
import { Translated } from "@/components/translated";
import { Button } from "@/components/ui/button";
import { ForgotPasswordForm } from "@/features/auth/password-reset/forgot-password-form";
import { useRouter } from "@/i18n/navigation";
import { LoginForm } from "./login-form";

type LoginDialogProps = {
  trigger: ReactElement;
  redirectTo?: "/app";
};

export function LoginDialog({ trigger, redirectTo }: LoginDialogProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"login" | "forgot-password">("login");
  const router = useRouter();

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen);

    if (!isOpen) {
      setView("login");
    }
  }

  function handleSuccess() {
    handleOpenChange(false);

    if (redirectTo) {
      router.replace(redirectTo);
    } else {
      router.refresh();
    }
  }

  return (
    <AppDialog
      trigger={trigger}
      open={open}
      onOpenChange={handleOpenChange}
      title={
        view === "login" ? (
          <Translated
            namespace="login"
            variant="body"
            renderTranslation={(translate) => translate("title")}
            component="span"
          />
        ) : (
          <Translated
            namespace="password-reset"
            variant="body"
            renderTranslation={(translate) => translate("forgot-title")}
            component="span"
          />
        )
      }
      description={
        view === "login" ? (
          <Translated
            namespace="login"
            variant="small"
            renderTranslation={(translate) => translate("description")}
            component="span"
          />
        ) : (
          <Translated
            namespace="password-reset"
            variant="small"
            renderTranslation={(translate) => translate("forgot-description")}
            component="span"
          />
        )
      }
    >
      {view === "login" ? (
        <div className="grid gap-2">
          <LoginForm onSuccess={handleSuccess} className="grid gap-5" />
          <Button
            variant="link"
            className="justify-start px-0"
            onClick={() => setView("forgot-password")}
          >
            <Translated
              namespace="login"
              variant="small"
              renderTranslation={(translate) =>
                translate("forgot-password-link")
              }
              component="span"
            />
          </Button>
        </div>
      ) : (
        <div className="grid gap-2">
          <ForgotPasswordForm />
          <Button
            variant="link"
            className="justify-start px-0"
            onClick={() => setView("login")}
          >
            <Translated
              namespace="password-reset"
              variant="small"
              renderTranslation={(translate) => translate("back-to-login")}
              component="span"
            />
          </Button>
        </div>
      )}
    </AppDialog>
  );
}
