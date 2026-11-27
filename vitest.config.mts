import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const origin = "http://frontend.test";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    alias: { "server-only": "next/dist/compiled/server-only/empty.js" },
    environment: "jsdom",
    environmentOptions: { jsdom: { url: origin } },
    server: { deps: { inline: ["next-intl"] } },
    // The generated client constructs a Request, which needs an absolute URL in Node.
    env: { NEXT_PUBLIC_API_BASE_URL: `${origin}/api/backend` },
    setupFiles: ["./src/tests/setup.ts"],
    css: true,
  },
});
