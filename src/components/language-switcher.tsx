"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const languages = [
  { locale: "sr-Latn", message: "sr-latn" },
  { locale: "en", message: "en" },
] as const;

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("language-switcher");

  return (
    <nav aria-label={t("label")} className="flex items-center gap-1 text-sm">
      {languages.map(({ locale, message }, index) => (
        <span key={locale} className="flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-muted-foreground">
              ·
            </span>
          )}
          <Link
            href={pathname}
            locale={locale}
            aria-current={currentLocale === locale ? "page" : undefined}
            className={
              currentLocale === locale
                ? "text-foreground font-semibold"
                : "text-muted-foreground hover:text-foreground transition-colors"
            }
          >
            {t(message)}
          </Link>
        </span>
      ))}
    </nav>
  );
}
