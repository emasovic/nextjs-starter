import { vi } from "vitest";
import type * as accessTokenCookie from "./access-token-cookie";

export const getAccessToken = vi.fn<typeof accessTokenCookie.getAccessToken>();
export const setAccessToken = vi.fn<typeof accessTokenCookie.setAccessToken>();
