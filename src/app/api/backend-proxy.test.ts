// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  getAccessToken,
  setAccessToken,
} from "@/lib/auth/access-token-cookie.mock";
import { server } from "@/tests/server";
import {
  backendOrigin,
  createBackendLoginHandler,
  createExperienceUpdateMock,
  createUnexpectedUpstreamMock,
  rateLimitedAuthHandlers,
} from "./backend-proxy.mock";
import { PATCH, POST, PUT } from "./backend/[...path]/route";
import { POST as login } from "./backend/auth/login/route";

vi.mock(
  "@/lib/auth/access-token-cookie",
  () => import("@/lib/auth/access-token-cookie.mock"),
);

const requestBody = '{"name":"Example"}';

function request(method: string, path: string) {
  return new Request(`http://frontend.test${path}`, {
    method,
    body: requestBody,
    headers: { "content-type": "application/json" },
  });
}

function context(path: string[]) {
  return { params: Promise.resolve({ path }) };
}

describe("backend proxy", () => {
  beforeEach(() => {
    vi.stubEnv("NEST_API_URL", backendOrigin);
  });

  afterEach(() => {
    getAccessToken.mockReset();
    setAccessToken.mockReset();
    vi.unstubAllEnvs();
  });

  it.each([
    ["PUT", PUT],
    ["PATCH", PATCH],
  ] as const)(
    "forwards the body and authentication for %s",
    async (method, forwardRequest) => {
      getAccessToken.mockResolvedValue("session-token");
      const { handler, receiveRequest } = createExperienceUpdateMock(method);
      server.use(handler);

      const response = await forwardRequest(
        request(method, "/api/backend/experiences/1"),
        context(["experiences", "1"]),
      );

      expect(receiveRequest).toHaveBeenCalledExactlyOnceWith(
        "Bearer session-token",
        requestBody,
      );
      expect(response.status).toBe(204);
    },
  );

  it("keeps successful login tokens in the cookie and returns the browser contract", async () => {
    const user = {
      id: "user-id",
      firstName: "Test",
      lastName: "Member",
      email: "member@example.test",
    };
    server.use(createBackendLoginHandler(user));

    const response = await login(request("POST", "/api/backend/auth/login"));

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ user });
    expect(setAccessToken).toHaveBeenCalledWith(
      "session-token",
      expect.any(Date),
    );
  });

  it("serves login only through its dedicated route", async () => {
    const { handler, upstreamRequest } = createUnexpectedUpstreamMock();
    server.use(handler);

    const response = await POST(
      request("POST", "/api/backend/auth/login"),
      context(["auth", "login"]),
    );

    expect(response.status).toBe(404);
    expect(upstreamRequest).not.toHaveBeenCalled();
  });

  it("preserves the backend's rate-limit instructions on both auth paths", async () => {
    server.use(...rateLimitedAuthHandlers);

    const responses = await Promise.all([
      login(request("POST", "/api/backend/auth/login")),
      POST(
        request("POST", "/api/backend/auth/forgot-password"),
        context(["auth", "forgot-password"]),
      ),
    ]);
    for (const response of responses) {
      expect(response.status).toBe(429);
      expect(response.headers.get("retry-after")).toBe("60");
      expect(response.headers.get("cache-control")).toBe("no-store");
    }
    expect(setAccessToken).not.toHaveBeenCalled();
  });
});
