import { http, HttpResponse } from "msw";
import type { AuthControllerMeResponse } from "@/modules/codegen/generated/auth/types.gen";

const currentUserEndpoint = "/api/backend/auth/me";

export const signedInUserHandler = http.get(currentUserEndpoint, () =>
  HttpResponse.json<AuthControllerMeResponse>({
    id: "user-id",
    firstName: "Elvis",
    lastName: "Henk",
    email: "elvis@example.com",
    emailVerified: true,
    roles: ["MEMBER"],
  }),
);

export const expiredSessionHandler = http.get(currentUserEndpoint, () =>
  HttpResponse.json(
    { message: "Unauthorized", statusCode: 401 },
    { status: 401 },
  ),
);
