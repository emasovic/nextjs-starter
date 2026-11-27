import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["sr-latn", "en"],
  defaultLocale: "sr-latn",
  localePrefix: {
    mode: "always",
    prefixes: {
      "sr-latn": "/sr",
    },
  },
});
