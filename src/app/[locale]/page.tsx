import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/language-switcher";

export default function Home() {
  const t = useTranslations("home");

  return (
    <main className="min-h-screen px-6 py-8">
      <header className="mx-auto flex w-full max-w-6xl justify-end">
        <LanguageSwitcher />
      </header>
      <section className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-2xl flex-col items-center justify-center text-center">
        <p className="text-primary mb-5 text-sm font-semibold tracking-[0.2em] uppercase">
          {t("city-label")}
        </p>
        <h1 className="text-foreground text-4xl font-semibold tracking-tight sm:text-6xl">
          {t("title")}
        </h1>
        <p className="text-muted-foreground mt-6 text-lg">{t("description")}</p>
      </section>
    </main>
  );
}
