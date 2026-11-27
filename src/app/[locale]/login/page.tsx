import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { LoginForm } from "@/features/auth/login/login-form";
import { Link } from "@/i18n/navigation";

export default function LoginPage() {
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
          namespace="login"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-primary mb-3 font-semibold tracking-[0.18em] uppercase"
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
          className="text-primary mt-6 text-center underline underline-offset-4"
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
