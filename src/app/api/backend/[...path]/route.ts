import { getAccessToken } from "@/lib/auth/access-token-cookie";

type HandlerContext = {
  params: Promise<{ path: string[] }>;
};

const forwardedRequestHeaders = [
  "accept",
  "content-type",
  "if-match",
  "if-none-match",
  "idempotency-key",
];

const forwardedResponseHeaders = [
  "cache-control",
  "content-type",
  "etag",
  "last-modified",
];

async function proxyRequest(request: Request, context: HandlerContext) {
  const apiBaseUrl = process.env.NEST_API_URL;

  if (!apiBaseUrl) {
    return Response.json(
      { message: "The NestJS API URL is not configured." },
      { status: 500 },
    );
  }

  const { path } = await context.params;

  if (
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

  const upstreamUrl = new URL(
    `${path.map(encodeURIComponent).join("/")}${new URL(request.url).search}`,
    `${apiBaseUrl.replace(/\/+$/, "")}/`,
  );
  const headers = new Headers();

  for (const name of forwardedRequestHeaders) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const accessToken = await getAccessToken();
  if (accessToken) headers.set("authorization", `Bearer ${accessToken}`);

  const method = request.method.toUpperCase();
  const body =
    method === "GET" || method === "HEAD"
      ? undefined
      : await request.arrayBuffer();
  const upstreamResponse = await fetch(upstreamUrl, {
    method,
    headers,
    body,
    cache: "no-store",
  });
  const responseHeaders = new Headers();

  for (const name of forwardedResponseHeaders) {
    const value = upstreamResponse.headers.get(name);
    if (value) responseHeaders.set(name, value);
  }

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    headers: responseHeaders,
  });
}

export const GET = proxyRequest;
export const HEAD = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
