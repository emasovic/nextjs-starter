import "server-only";

import { cookies } from "next/headers";

export const ACCESS_TOKEN_COOKIE = "access_token";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

export async function getAccessToken() {
  return (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
}

export async function setAccessToken(token: string, expiresAt?: Date) {
  (await cookies()).set(ACCESS_TOKEN_COOKIE, token, {
    ...cookieOptions,
    ...(expiresAt ? { expires: expiresAt } : {}),
  });
}

export async function clearAccessToken() {
  (await cookies()).set(ACCESS_TOKEN_COOKIE, "", {
    ...cookieOptions,
    maxAge: 0,
  });
}
