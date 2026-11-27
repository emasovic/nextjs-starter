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
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
      <Translated
        namespace="registration"
        renderTranslation={(translate) => translate("brand")}
        variant="body"
        className="font-semibold"
        component="span"
      />
      <div className="flex items-center gap-4">
        <LogoutButton />
        <LanguageSwitcher />
      </div>
    </header>
  );

  if (isPending || isUnauthorized) {
    return (
      <main className="min-h-screen px-6 py-8" aria-busy="true">
        {pageHeader}
        <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl items-center justify-center text-center">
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
      <main className="min-h-screen px-6 py-8">
        {pageHeader}
        <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl flex-col items-center justify-center text-center">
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
    <main className="min-h-screen px-6 py-8">
      {pageHeader}
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl flex-col justify-center py-12">
        <Translated
          namespace="home"
          renderTranslation={(translate) => translate("dashboard-eyebrow")}
          variant="caption"
          className="text-primary mb-3 font-semibold tracking-[0.18em] uppercase"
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
        <section className="bg-card border-border mt-10 rounded-2xl border p-6 sm:p-8">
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
            className="text-muted-foreground mt-6"
          />
        </section>
      </section>
    </main>
  );
}
