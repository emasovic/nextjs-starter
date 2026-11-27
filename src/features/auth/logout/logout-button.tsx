"use client";

import { Button } from "@/components/ui/button";
import { Translated } from "@/components/translated";
import { useLogoutMutation } from "./use-logout-mutation";

export function LogoutButton() {
  const logoutMutation = useLogoutMutation();

  return (
    <Button
      variant="outline"
      onClick={() => logoutMutation.mutate()}
      disabled={logoutMutation.isPending}
    >
      <Translated
        namespace="home"
        renderTranslation={(translate) =>
          logoutMutation.isPending
            ? translate("logging-out")
            : translate("logout")
        }
        variant="small"
        component="span"
      />
    </Button>
  );
}
