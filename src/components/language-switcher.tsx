"use client";

import { Translated } from "@/components/translated";
import { Typography } from "@/components/ui/typography";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";

const languages = [
  { locale: "sr-latn", message: "sr-latn" },
  { locale: "en", message: "en" },
] as const;

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("language-switcher");

  return (
    <nav aria-label={t("label")} className="flex items-center gap-1">
      {languages.map(({ locale, message }, index) => (
        <Typography
          component="span"
          variant="small"
          key={locale}
          className="flex items-center gap-1"
        >
          {index > 0 && (
            <Typography
              component="span"
              variant="small"
              aria-hidden="true"
              className="text-muted-foreground"
            >
              ·
            </Typography>
          )}
          <Translated
            component={Link}
            href={pathname}
            locale={locale}
            namespace="language-switcher"
            renderTranslation={(translate) => translate(message)}
            variant="small"
            aria-current={currentLocale === locale ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 min-w-11 items-center justify-center px-1 transition-colors motion-reduce:transition-none",
              currentLocale === locale
                ? "text-foreground font-semibold underline underline-offset-4"
                : "text-muted-foreground hover:text-foreground",
            )}
          />
        </Typography>
      ))}
    </nav>
  );
}
