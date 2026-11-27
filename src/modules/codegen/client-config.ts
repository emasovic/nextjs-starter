import type { CreateClientConfig } from "./generated/shared/client.gen";

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api/backend",
});
