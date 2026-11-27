import { clearAccessToken } from "@/lib/auth/access-token-cookie";

export async function POST() {
  await clearAccessToken();

  return new Response(null, {
    status: 204,
    headers: { "cache-control": "no-store" },
  });
}
