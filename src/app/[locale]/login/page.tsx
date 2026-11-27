import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { LoginForm } from "@/features/auth/login/login-form";
import { Link } from "@/i18n/navigation";

export default function LoginPage() {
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
          namespace="login"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-3 font-semibold uppercase"
        />
        <Translated
          namespace="login"
          renderTranslation={(translate) => translate("title")}
          variant="h1"
          className="text-foreground"
        />
        <Translated
          namespace="login"
          renderTranslation={(translate) => translate("description")}
          variant="body"
          className="text-muted-foreground mt-3"
        />
        <LoginForm />
        <Translated
          component={Link}
          namespace="login"
          renderTranslation={(translate) => translate("register-link")}
          variant="small"
          className="text-primary mt-4 text-center underline underline-offset-4 sm:mt-6"
          href="/register"
        />
        <Translated
          component={Link}
          namespace="login"
          renderTranslation={(translate) => translate("forgot-password-link")}
          variant="small"
          className="text-primary mt-3 text-center underline underline-offset-4"
          href="/forgot-password"
        />
      </section>
    </main>
  );
}
