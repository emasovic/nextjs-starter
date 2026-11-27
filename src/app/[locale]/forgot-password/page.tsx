import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { ForgotPasswordForm } from "@/features/auth/password-reset/forgot-password-form";
import { Link } from "@/i18n/navigation";

export default async function ForgotPasswordPage() {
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
          renderTranslation={(translate) => translate("forgot-eyebrow")}
          variant="caption"
          className="text-primary mb-3 font-semibold tracking-[0.18em] uppercase"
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
