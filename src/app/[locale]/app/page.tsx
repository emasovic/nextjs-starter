"use client";

import { useEffect } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Button } from "@/components/ui/button";
import { Translated } from "@/components/translated";
import { LogoutButton } from "@/features/auth/logout/logout-button";
import { useAuthControllerMeQuery } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";
import { useRouter } from "@/i18n/navigation";

function isUnauthorizedError(error: unknown) {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  if (!("statusCode" in error)) {
    return false;
  }

  return error.statusCode === 401;
}

export default function Home() {
  const router = useRouter();
  const {
    data: user,
    error,
    isError,
    isPending,
    refetch,
  } = useAuthControllerMeQuery();
  const isUnauthorized = isUnauthorizedError(error);

  useEffect(() => {
    if (isError && isUnauthorized) {
      router.replace("/login");
    }
  }, [isError, isUnauthorized, router]);

  const pageHeader = (
    <header className="max-w-content mx-auto flex w-full items-center justify-between gap-4">
      <Translated
        namespace="registration"
        renderTranslation={(translate) => translate("brand")}
        variant="body"
        className="font-semibold"
        component="span"
      />
      <div className="flex flex-wrap items-center justify-end gap-2">
        <LogoutButton />
        <LanguageSwitcher />
      </div>
    </header>
  );

  if (isPending || isUnauthorized) {
    return (
      <main className="page-layout" aria-busy="true">
        {pageHeader}
        <section className="page-section max-w-reading items-center text-center">
          <Translated
            role="status"
            namespace="home"
            renderTranslation={(translate) => translate("checking-session")}
            variant="body"
          />
        </section>
      </main>
    );
  }

  if (isError || !user) {
    return (
      <main className="page-layout">
        {pageHeader}
        <section className="page-section max-w-reading items-center text-center">
          <Translated
            namespace="home"
            renderTranslation={(translate) => translate("account-error-title")}
            variant="h1"
          />
          <Translated
            namespace="home"
            renderTranslation={(translate) =>
              translate("account-error-description")
            }
            variant="body"
            className="text-muted-foreground mt-3"
          />
          <Button className="mt-6" onClick={() => void refetch()}>
            <Translated
              namespace="home"
              renderTranslation={(translate) => translate("retry")}
              variant="small"
              component="span"
            />
          </Button>
        </section>
      </main>
    );
  }

  return (
    <main className="page-layout">
      {pageHeader}
      <section className="page-section max-w-reading">
        <Translated
          namespace="home"
          renderTranslation={(translate) => translate("dashboard-eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-3 font-semibold uppercase"
        />
        <Translated
          namespace="home"
          renderTranslation={(translate) =>
            translate("welcome", { firstName: user.firstName })
          }
          variant="display"
          className="text-foreground"
        />
        <Translated
          namespace="home"
          renderTranslation={(translate) => translate("dashboard-description")}
          variant="lead"
          className="mt-4"
        />
        <section className="bg-card text-card-foreground mt-10 rounded-lg border p-4 sm:p-6">
          <Translated
            namespace="home"
            renderTranslation={(translate) => translate("placeholder-title")}
            variant="h2"
          />
          <Translated
            namespace="home"
            renderTranslation={(translate) =>
              translate("placeholder-description")
            }
            variant="body"
            className="text-muted-foreground mt-3"
          />
          <Translated
            namespace="home"
            renderTranslation={(translate) =>
              translate("signed-in-as", { email: user.email })
            }
            variant="small"
            className="text-muted-foreground mt-6 wrap-anywhere"
          />
        </section>
      </section>
    </main>
  );
}
