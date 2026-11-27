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
    <main className="min-h-screen px-6 py-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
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
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-md flex-col justify-center py-12">
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("reset-eyebrow")}
          variant="caption"
          className="text-primary mb-3 font-semibold tracking-[0.18em] uppercase"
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
              <div className="bg-muted h-9 animate-pulse rounded-md" />
              <div className="bg-muted h-9 animate-pulse rounded-md" />
              <div className="bg-muted h-10 animate-pulse rounded-md" />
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
