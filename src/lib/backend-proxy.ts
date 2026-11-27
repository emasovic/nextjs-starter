import "server-only";
import { isIP } from "node:net";

const requestHeaders = [
  "accept",
  "content-type",
  "if-match",
  "if-none-match",
  "idempotency-key",
];

const responseHeaders = [
  "cache-control",
  "content-type",
  "etag",
  "last-modified",
  "retry-after",
  "www-authenticate",
];

function copyHeaders(source: Headers, names: string[]) {
  const headers = new Headers();
  for (const name of names) {
    const value = source.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  return headers;
}

export async function fetchBackend(
  request: Request,
  path: string[],
  accessToken?: string,
) {
  const apiBaseUrl = process.env.NEST_API_URL;
  if (!apiBaseUrl) {
    return Response.json(
      { message: "The NestJS API URL is not configured." },
      { status: 500 },
    );
  }

  const upstreamUrl = new URL(
    `${path.map(encodeURIComponent).join("/")}${new URL(request.url).search}`,
    `${apiBaseUrl.replace(/\/+$/, "")}/`,
  );
  const headers = copyHeaders(request.headers, requestHeaders);
  if (accessToken) {
    headers.set("authorization", `Bearer ${accessToken}`);
  }
  const trustedClientIpHeader = process.env.TRUSTED_CLIENT_IP_HEADER;
  if (trustedClientIpHeader) {
    const clientIp = request.headers.get(trustedClientIpHeader);
    if (clientIp && isIP(clientIp)) {
      headers.set("x-forwarded-for", clientIp);
    }
  }

  try {
    return await fetch(upstreamUrl, {
      method: request.method,
      headers,
      body: request.body === null ? undefined : await request.arrayBuffer(),
      cache: "no-store",
      redirect: "manual",
      signal: request.signal,
    });
  } catch (error) {
    if (request.signal.aborted) {
      throw error;
    }
    return Response.json(
      { message: "The API is unavailable." },
      { status: 502 },
    );
  }
}

export function forwardBackendResponse(response: Response, noStore = false) {
  const headers = copyHeaders(response.headers, responseHeaders);
  if (noStore) {
    headers.set("cache-control", "no-store");
  }
  return new Response(response.body, { status: response.status, headers });
}
