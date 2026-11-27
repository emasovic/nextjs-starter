import { getAccessToken } from "@/lib/auth/access-token-cookie";
import { fetchBackend, forwardBackendResponse } from "@/lib/backend-proxy";

type HandlerContext = {
  params: Promise<{ path: string[] }>;
};

const forwardedAuthPosts = new Set([
  "register",
  "confirm-email",
  "resend-confirmation",
  "forgot-password",
  "reset-password",
]);

async function proxyRequest(request: Request, context: HandlerContext) {
  const { path } = await context.params;

  if (
    !path.length ||
    path.some(
      (segment) =>
        !segment ||
        segment === "." ||
        segment === ".." ||
        segment.includes("/") ||
        segment.includes("\\"),
    )
  ) {
    return Response.json({ message: "Invalid API path." }, { status: 400 });
  }

  const isAuth = path[0].toLowerCase() === "auth";
  if (
    isAuth &&
    (path[0] !== "auth" ||
      path.length !== 2 ||
      !(
        (request.method === "GET" && path[1] === "me") ||
        (request.method === "POST" && forwardedAuthPosts.has(path[1]))
      ))
  ) {
    return Response.json({ message: "API route not found." }, { status: 404 });
  }

  const token = await getAccessToken();
  const response = await fetchBackend(request, path, token);
  return forwardBackendResponse(response, isAuth || Boolean(token));
}

export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
