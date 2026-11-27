"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { authControllerMeQueryKey } from "@/modules/codegen/generated/auth/@tanstack/react-query.gen";

function isUnauthorizedError(error: unknown) {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  if (!("statusCode" in error)) {
    return false;
  }

  return error.statusCode === 401;
}

function notifyRequestError(
  error: unknown,
  fallback = "Something went wrong. Please try again.",
) {
  if (typeof window === "undefined") return;
  if (error instanceof Error && error.name === "AbortError") return;

  const message =
    error instanceof Error
      ? error.message
      : typeof error === "object" &&
          error !== null &&
          "message" in error &&
          typeof error.message === "string"
        ? error.message
        : fallback;

  toast.error(message);
}

function createQueryClient() {
  const queryClient = new QueryClient({
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.meta?.suppressToast !== true) {
          notifyRequestError(error);
        }
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        if (mutation.meta?.suppressToast !== true) {
          const fallback = mutation.meta?.errorFallback;
          notifyRequestError(
            error,
            typeof fallback === "string" ? fallback : undefined,
          );
        }
      },
    }),
  });

  queryClient.setQueryDefaults(authControllerMeQueryKey(), {
    meta: { suppressToast: true },
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error)) {
        return false;
      }

      return failureCount < 3;
    },
  });

  return queryClient;
}

export function QueryProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
