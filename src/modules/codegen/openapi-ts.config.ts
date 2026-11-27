import { defineConfig } from "@hey-api/openapi-ts";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const moduleDirectory = import.meta.dirname;
type OpenApiSchema = {
  type?: string;
  required?: string[];
  properties?: Record<string, unknown>;
};
type OpenApiResponse = {
  description?: string;
  content?: Record<string, { schema?: OpenApiSchema }>;
};
type OpenApiOperation = {
  tags?: string[];
  responses?: Record<string, OpenApiResponse>;
  [key: string]: unknown;
};
type OpenApiDocument = {
  paths: Record<string, Record<string, unknown>>;
  [key: string]: unknown;
};

const openApiDocument = JSON.parse(
  readFileSync(
    resolve(moduleDirectory, "../../../../backend/openapi.json"),
    "utf8",
  ),
) as OpenApiDocument;
const httpMethods = new Set([
  "delete",
  "get",
  "head",
  "options",
  "patch",
  "post",
  "put",
  "trace",
]);

const pathsByDomain = new Map<
  string,
  Record<string, Record<string, unknown>>
>();

function withBrowserLoginResponse(
  operation: OpenApiOperation,
): OpenApiOperation {
  const user =
    operation.responses?.["200"]?.content?.["application/json"]?.schema
      ?.properties?.user;
  if (!user) {
    throw new Error("The backend login response must define a user schema.");
  }

  return {
    ...operation,
    responses: {
      ...operation.responses,
      "200": {
        description: "Signed in. Next.js sets the HttpOnly session cookie.",
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["user"],
              properties: { user },
            },
          },
        },
      },
    },
  };
}

for (const [path, pathItem] of Object.entries(openApiDocument.paths)) {
  const pathMetadata = Object.fromEntries(
    Object.entries(pathItem).filter(([key]) => !httpMethods.has(key)),
  );

  for (const [method, rawOperation] of Object.entries(pathItem)) {
    if (!httpMethods.has(method)) continue;
    let operation = rawOperation as OpenApiOperation;
    if (path === "/auth/login" && method === "post") {
      operation = withBrowserLoginResponse(operation);
    }
    const tags = operation.tags?.length ? operation.tags : ["default"];
    for (const tag of tags) {
      const paths = pathsByDomain.get(tag) ?? {};
      const currentPathItem = paths[path] ?? { ...pathMetadata };
      currentPathItem[method] = operation;
      paths[path] = currentPathItem;
      pathsByDomain.set(tag, paths);
    }
  }
}

export default defineConfig(
  [...pathsByDomain.entries()].map(([tag, paths]) => ({
    input: {
      ...openApiDocument,
      paths,
    },
    output: resolve(
      moduleDirectory,
      "generated",
      tag.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    ),
    plugins: [
      "@hey-api/typescript",
      "@hey-api/sdk",
      {
        name: "@hey-api/client-next",
        runtimeConfigPath: resolve(moduleDirectory, "client-config.js"),
      },
      {
        name: "@tanstack/react-query",
        queryOptions: true,
        useQuery: true,
        mutationOptions: true,
        useMutation: true,
      },
    ],
  })),
);
