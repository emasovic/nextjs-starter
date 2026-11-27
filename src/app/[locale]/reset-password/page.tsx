import { Suspense } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { ResetPasswordForm } from "@/features/auth/password-reset/reset-password-form";
import { Link } from "@/i18n/navigation";

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  return (
    <main className="page-layout">
      <header className="max-w-content mx-auto flex w-full items-center justify-between gap-4">
        <Translated
          component={Link}
          href="/"
          namespace="registration"
          renderTranslation={(translate) => translate("brand")}
          variant="small"
          className="text-foreground font-semibold"
        />
        <LanguageSwitcher />
      </header>
      <section className="page-section max-w-form">
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("reset-eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-3 font-semibold uppercase"
        />
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("reset-title")}
          variant="h1"
          className="text-foreground"
        />
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("reset-description")}
          variant="body"
          className="text-muted-foreground mt-3"
        />
        <Suspense
          fallback={
            <div className="mt-8 grid gap-5" aria-hidden="true">
              <div className="bg-muted h-11 rounded-sm motion-safe:animate-pulse" />
              <div className="bg-muted h-11 rounded-sm motion-safe:animate-pulse" />
              <div className="bg-muted h-11 rounded-sm motion-safe:animate-pulse" />
            </div>
          }
        >
          <ResetPasswordPageContent searchParams={searchParams} />
        </Suspense>
        <Translated
          component={Link}
          namespace="password-reset"
          renderTranslation={(translate) => translate("back-home")}
          variant="small"
          className="text-primary mt-6 text-center underline underline-offset-4"
          href="/"
        />
      </section>
    </main>
  );
}

async function ResetPasswordPageContent({
  searchParams,
}: ResetPasswordPageProps) {
  const { token } = await searchParams;
  const resetToken = typeof token === "string" ? token : undefined;

  return <ResetPasswordForm token={resetToken} />;
}
