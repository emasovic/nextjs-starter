import { Suspense } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { ConfirmEmailPanel } from "@/features/auth/confirm-email/confirm-email-panel";
import { Link } from "@/i18n/navigation";

type ConfirmEmailPageProps = {
  searchParams: Promise<{ token?: string | string[] }>;
};

export default function ConfirmEmailPage({
  searchParams,
}: ConfirmEmailPageProps) {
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
          namespace="confirmation"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-3 font-semibold uppercase"
        />
        <Translated
          namespace="confirmation"
          renderTranslation={(translate) => translate("title")}
          variant="h1"
          className="text-foreground"
        />
        <Suspense
          fallback={
            <div className="mt-4 grid gap-5" aria-hidden="true">
              <div className="bg-muted h-11 rounded-sm motion-safe:animate-pulse" />
              <div className="bg-muted h-11 rounded-sm motion-safe:animate-pulse" />
            </div>
          }
        >
          <ConfirmEmailPageContent searchParams={searchParams} />
        </Suspense>
        <Translated
          component={Link}
          namespace="confirmation"
          renderTranslation={(translate) => translate("back-home")}
          variant="small"
          className="text-primary mt-6 text-center underline underline-offset-4"
          href="/"
        />
      </section>
    </main>
  );
}

async function ConfirmEmailPageContent({
  searchParams,
}: ConfirmEmailPageProps) {
  const { token } = await searchParams;
  const confirmationToken = typeof token === "string" ? token : undefined;

  return <ConfirmEmailPanel token={confirmationToken} />;
}
