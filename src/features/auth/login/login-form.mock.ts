import { http, HttpResponse } from "msw";
import { vi } from "vitest";
import type { AuthControllerLoginResponse } from "@/modules/codegen/generated/auth/types.gen";

export function createLoginMock() {
  const receiveCredentials = vi.fn<(body: unknown) => void>();
  const handler = http.post("/api/backend/auth/login", async ({ request }) => {
    receiveCredentials(await request.json());
    return HttpResponse.json<AuthControllerLoginResponse>({
      user: {
        id: "new-account",
        firstName: "Test",
        lastName: "Member",
        email: "member@example.test",
      },
    });
  });

  return { handler, receiveCredentials };
}
