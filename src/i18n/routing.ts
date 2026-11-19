import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sr-Latn", "en"],
  defaultLocale: "sr-Latn",
  localePrefix: {
    mode: "always",
    prefixes: {
      "sr-Latn": "/sr",
    },
  },
});
