import { routing } from "@/i18n/routing";
import englishMessages from "@/messages/en.json";
import serbianMessages from "@/messages/sr-latn.json";
import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import type { ReactNode } from "react";

type Locale = (typeof routing.locales)[number];

const messagesByLocale = {
  en: englishMessages,
  "sr-latn": serbianMessages,
} satisfies Record<Locale, AbstractIntlMessages>;

type TranslationProviderProps = {
  children: ReactNode;
  locale?: Locale;
  messages?: AbstractIntlMessages;
};

export function TranslationProvider({
  children,
  locale = routing.defaultLocale,
  messages = messagesByLocale[locale],
}: TranslationProviderProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
