import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServer } from "@/lib/supabase-server";

// Google/Facebook land back here with a `code`. Exchange it for a session,
// then send first-time OAuth sign-ins to finish setting up (role, phone)
// before anything else: a missing phone means that step was never done.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const supabase = await createSupabaseServer();
  if (code) await supabase.auth.exchangeCodeForSession(code);

  const { data } = await supabase.auth.getClaims();
  const userId = (data?.claims as { sub?: string } | undefined)?.sub;
  if (!userId) return NextResponse.redirect(new URL("/login", request.url));

  const { data: contact } = await supabase
    .from("private_contacts")
    .select("phone")
    .eq("user_id", userId)
    .maybeSingle();
  const dest = contact?.phone ? "/dashboard" : "/onboarding";
  return NextResponse.redirect(new URL(dest, request.url));
}
