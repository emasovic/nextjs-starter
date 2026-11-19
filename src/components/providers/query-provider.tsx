"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
  type QueryFunction,
} from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-fetch";


const defaultQueryFn: QueryFunction = ({ queryKey, signal }) => {
  const path = queryKey[0];

  if (typeof path !== "string") {
    throw new Error("The first query key item must be an API path.");
  }

  return apiFetch(path, { signal });
};

function notifyRequestError(error: unknown) {
  if (typeof window === "undefined") return;
  if (error instanceof Error && error.name === "AbortError") return;

  toast.error(
    error instanceof Error
      ? error.message
      : "Something went wrong. Please try again.",
  );
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        queryFn: defaultQueryFn,
      },
    },
    queryCache: new QueryCache({
      onError: (error, query) => {
        if (query.meta?.suppressToast !== true) {
          notifyRequestError(error)
        };
      },
    }),
    mutationCache: new MutationCache({
      onError: (error, _variables, _context, mutation) => {
        if (mutation.meta?.suppressToast !== true) {
          notifyRequestError(error)
        };
      },
    }),
  });
}

export function QueryProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
