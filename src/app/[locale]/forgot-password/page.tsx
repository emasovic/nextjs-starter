import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { ForgotPasswordForm } from "@/features/auth/password-reset/forgot-password-form";
import { Link } from "@/i18n/navigation";

export default async function ForgotPasswordPage() {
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
          renderTranslation={(translate) => translate("forgot-eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-3 font-semibold uppercase"
        />
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("forgot-title")}
          variant="h1"
          className="text-foreground"
        />
        <Translated
          namespace="password-reset"
          renderTranslation={(translate) => translate("forgot-description")}
          variant="body"
          className="text-muted-foreground mt-3"
        />
        <ForgotPasswordForm />
        <Translated
          component={Link}
          namespace="password-reset"
          renderTranslation={(translate) => translate("back-to-login")}
          variant="small"
          className="text-primary mt-6 text-center underline underline-offset-4"
          href="/login"
        />
      </section>
    </main>
  );
}
