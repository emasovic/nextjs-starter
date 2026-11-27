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
    <main className="page-layout">
      <header className="max-w-content mx-auto flex w-full items-center justify-between gap-4">
        <Translated
          namespace="registration"
          renderTranslation={(translate) => translate("brand")}
          variant="body"
          className="font-semibold"
          component="span"
        />
        <LanguageSwitcher />
      </header>
      <section className="page-section max-w-reading items-center text-center">
        <Translated
          namespace="landing"
          renderTranslation={(translate) => translate("eyebrow")}
          variant="caption"
          className="text-brand-accent-foreground tracking-editorial mb-4 font-semibold uppercase sm:mb-5"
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
          className="mt-4 sm:mt-6"
        />
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-8">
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
          className="text-primary mt-4 underline underline-offset-4 sm:mt-6"
        />
      </section>
    </main>
  );
}
