import { LanguageSwitcher } from "@/components/language-switcher";
import { Translated } from "@/components/translated";
import { Button } from "@/components/ui/button";
import { LoginDialog } from "@/features/auth/login/login-dialog";
import { RegisterDialog } from "@/features/auth/register/register-dialog";
import { Link } from "@/i18n/navigation";

// Next.js can match missing top-level assets as locales during instant validation.
export const instant = false;

export default function LandingPage() {
  return (
    <main className="min-h-screen px-6 py-8">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <Translated
          namespace="registration"
          renderTranslation={(translate) => translate("brand")}
          variant="body"
          className="font-semibold"
          component="span"
        />
        <LanguageSwitcher />
      </header>
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl flex-col items-center justify-center text-center">
        <Translated
          namespace="landing"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-primary mb-5 font-semibold tracking-[0.2em] uppercase"
        />
        <Translated
          namespace="landing"
          renderTranslation={(translate) => translate("title")}
          variant="display"
          className="text-foreground"
        />
        <Translated
          namespace="landing"
          renderTranslation={(translate) => translate("description")}
          variant="lead"
          className="mt-6"
        />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <RegisterDialog
            trigger={
              <Translated
                component={Button}
                namespace="landing"
                renderTranslation={(translate) => translate("register")}
              />
            }
          />
          <LoginDialog
            redirectTo="/app"
            trigger={
              <Translated
                component={Button}
                namespace="landing"
                renderTranslation={(translate) => translate("login")}
                variant="outline"
              />
            }
          />
        </div>
        <Translated
          component={Link}
          href="/confirm-email"
          namespace="landing"
          renderTranslation={(translate) => translate("confirmation-link")}
          variant="small"
          className="text-primary mt-6 underline underline-offset-4"
        />
      </section>
    </main>
  );
}
