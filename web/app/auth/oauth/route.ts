import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServer } from "@/lib/supabase-server";
import { SITE_URL } from "@/lib/site";

const PROVIDERS = ["google", "facebook"] as const;
type Provider = (typeof PROVIDERS)[number];

function isProvider(value: string | null): value is Provider {
  return PROVIDERS.includes(value as Provider);
}

// A plain link (no client JS) to "/auth/oauth?provider=google" lands here,
// which starts the redirect to Google/Facebook and back to /auth/callback.
export async function GET(request: NextRequest) {
  const provider = request.nextUrl.searchParams.get("provider");
  if (!isProvider(provider)) return NextResponse.redirect(new URL("/login", request.url));

  const supabase = await createSupabaseServer();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: { redirectTo: `${SITE_URL}/auth/callback` },
  });
  if (error || !data.url) return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.redirect(data.url);
}
