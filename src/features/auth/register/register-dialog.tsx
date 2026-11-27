"use client";

import { useState, type ReactElement } from "react";
import { AppDialog } from "@/components/dialog";
import { Translated } from "@/components/translated";
import { RegisterForm } from "./register-form";

type RegisterDialogProps = {
  trigger: ReactElement;
};

export function RegisterDialog({ trigger }: RegisterDialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <AppDialog
      trigger={trigger}
      open={open}
      onOpenChange={setOpen}
      title={
        <Translated
          namespace="registration"
          variant="body"
          renderTranslation={(translate) => translate("title")}
          component="span"
        />
      }
      description={
        <Translated
          namespace="registration"
          variant="small"
          renderTranslation={(translate) => translate("description")}
          component="span"
        />
      }
    >
      <RegisterForm className="grid gap-5" />
    </AppDialog>
  );
}
