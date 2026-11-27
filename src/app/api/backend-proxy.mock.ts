import { http, HttpResponse } from "msw";
import { vi } from "vitest";
import type { AuthControllerLoginResponse } from "@/modules/codegen/generated/auth/types.gen";

export const backendOrigin = "http://backend.test";

const updateHandlers = { PUT: http.put, PATCH: http.patch };

export function createExperienceUpdateMock(
  method: keyof typeof updateHandlers,
) {
  const receiveRequest =
    vi.fn<(authorization: string | null, body: string) => void>();
  const handler = updateHandlers[method](
    `${backendOrigin}/experiences/1`,
    async ({ request }) => {
      receiveRequest(
        request.headers.get("authorization"),
        await request.text(),
      );
      return new HttpResponse(null, { status: 204 });
    },
  );

  return { handler, receiveRequest };
}

export function createBackendLoginHandler(
  user: AuthControllerLoginResponse["user"],
) {
  return http.post(`${backendOrigin}/auth/login`, () =>
    HttpResponse.json({ user, accessToken: "session-token", expiresIn: 900 }),
  );
}

export function createUnexpectedUpstreamMock() {
  const upstreamRequest = vi.fn(() => new HttpResponse(null, { status: 204 }));
  return { handler: http.all("*", upstreamRequest), upstreamRequest };
}

function rateLimited() {
  return HttpResponse.json(
    { message: "Too many requests" },
    { status: 429, headers: { "Retry-After": "60" } },
  );
}

export const rateLimitedAuthHandlers = [
  http.post(`${backendOrigin}/auth/login`, rateLimited),
  http.post(`${backendOrigin}/auth/forgot-password`, rateLimited),
];
