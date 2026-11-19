const apiPrefix = "/api/backend";

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Calls the same-origin BFF, which adds the HttpOnly session token upstream. */
function resolveApiUrl(path: string) {
  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("API paths must be relative paths starting with '/'.");
  }

  return `${apiPrefix}${path}`;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(resolveApiUrl(path), {
    ...init,
    credentials: "same-origin",
  });

  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    const message =
      typeof body === "object" && body !== null && "message" in body
        ? body.message
        : undefined;

    throw new ApiError(
      typeof message === "string"
        ? message
        : `Request failed with status ${response.status}.`,
      response.status,
    );
  }

  if (response.status === 204) return undefined as T;

  return (await response.json()) as T;
}
