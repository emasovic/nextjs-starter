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
          namespace="confirmation"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-primary mb-3 font-semibold tracking-[0.18em] uppercase"
        />
        <Translated
          namespace="confirmation"
          renderTranslation={(translate) => translate("title")}
          variant="h1"
          className="text-foreground"
        />
        <Translated
          namespace="confirmation"
          renderTranslation={(translate) => translate("description")}
          variant="body"
          className="text-muted-foreground mt-3"
        />
        <Suspense
          fallback={
            <div className="mt-8 grid gap-5" aria-hidden="true">
              <div className="bg-muted h-9 animate-pulse rounded-md" />
              <div className="bg-muted h-10 animate-pulse rounded-md" />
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
