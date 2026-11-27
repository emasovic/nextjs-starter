import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderOptions } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { createMockRouter } from "./router.mock";
import { TranslationProvider } from "./translation-provider";

type TestRenderOptions = Omit<RenderOptions, "wrapper"> &
  Pick<ComponentProps<typeof TranslationProvider>, "locale" | "messages"> & {
    pathname?: string;
  };

export function renderWithProviders(
  ui: ReactElement,
  {
    locale = routing.defaultLocale,
    messages,
    pathname = "/",
    ...renderOptions
  }: TestRenderOptions = {},
) {
  const user = userEvent.setup();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, gcTime: Infinity },
      mutations: { retry: false, gcTime: Infinity },
    },
  });
  const router = createMockRouter();
  const localizedPathname = getPathname({ href: pathname, locale });

  function Providers({ children }: { children: ReactNode }) {
    return (
      <AppRouterContext.Provider value={router}>
        <PathnameContext.Provider value={localizedPathname}>
          <TranslationProvider locale={locale} messages={messages}>
            <QueryClientProvider client={queryClient}>
              {children}
            </QueryClientProvider>
          </TranslationProvider>
        </PathnameContext.Provider>
      </AppRouterContext.Provider>
    );
  }

  return {
    ...render(ui, { ...renderOptions, wrapper: Providers }),
    user,
    queryClient,
    router,
  };
}
