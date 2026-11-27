import { setAccessToken } from "@/lib/auth/access-token-cookie";
import { fetchBackend, forwardBackendResponse } from "@/lib/backend-proxy";
import type { AuthControllerLoginResponse } from "@/modules/codegen/generated/auth/types.gen";

function readUser(
  value: unknown,
): AuthControllerLoginResponse["user"] | undefined {
  if (!value || typeof value !== "object") {
    return undefined;
  }

  const { id, firstName, lastName, email } = value as Record<string, unknown>;
  if (
    typeof id === "string" &&
    typeof firstName === "string" &&
    typeof lastName === "string" &&
    typeof email === "string"
  ) {
    return { id, firstName, lastName, email };
  }
}

export async function POST(request: Request) {
  const upstream = await fetchBackend(request, ["auth", "login"]);
  if (!upstream.ok) {
    return forwardBackendResponse(upstream, true);
  }

  const payload = (await upstream.json().catch(() => null)) as Record<
    string,
    unknown
  > | null;
  const accessToken = payload?.accessToken;
  const expiresIn = payload?.expiresIn;
  const user = readUser(payload?.user);
  const expiresAt = new Date(
    Date.now() + (typeof expiresIn === "number" ? expiresIn * 1000 : NaN),
  );
  if (
    typeof accessToken !== "string" ||
    !accessToken ||
    !user ||
    !Number.isFinite(expiresAt.getTime()) ||
    expiresAt.getTime() <= Date.now()
  ) {
    return Response.json(
      { message: "The authentication response was invalid." },
      { status: 502, headers: { "cache-control": "no-store" } },
    );
  }

  await setAccessToken(accessToken, expiresAt);
  return Response.json({ user } satisfies AuthControllerLoginResponse, {
    headers: { "cache-control": "no-store" },
  });
}
