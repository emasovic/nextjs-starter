---
name: frontend-i18n
description: Add or change localized frontend copy, locale routing, and translation lookups for Serbian and English.
---

# Frontend localization

Use this skill for localized copy, message catalogs, or locale-aware navigation in `frontend/`.

- Use `next-intl` and the existing routing setup in `src/i18n/`. Supported locales are Serbian Latin (`sr-Latn`, route `/sr`) and English (`en`, route `/en`).
- Keep message namespaces and keys kebab-case. Update both `src/messages/en.json` and `src/messages/sr-Latn.json` together, preserving the same key structure.
- Keep copy in message catalogs rather than embedding user-facing text in components. Use the typed `useTranslations`, `getTranslations`, or navigation helpers already used by nearby code.
- Keep locale switching on the current localized route using `src/i18n/navigation.ts`; do not construct locale URLs manually.
- When adding a locale or changing message shape, inspect `src/i18n/types.d.ts`, request configuration, and routing so compile-time message types and runtime configuration remain aligned.
