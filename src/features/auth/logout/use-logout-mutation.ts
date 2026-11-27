"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

export function useLogoutMutation() {
  const t = useTranslations("home");
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error(t("logout-error"));
      }
    },
    onSuccess: () => {
      queryClient.clear();
      router.replace("/");
    },
  });
}
