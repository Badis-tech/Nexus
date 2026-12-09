import { ImageResponse } from "next/og";
import { createSupabaseServer } from "@/lib/supabase-server";
import { getI18n } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// A street-plate card: the job's title, trade and city, the way a WhatsApp
// or Facebook share would want to see it. Falls back to a plain brand plate
// when the job is gone, rather than failing the share preview.
export default async function JobImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { t, category } = await getI18n();
  const supabase = await createSupabaseServer();
  const { data: job } = await supabase
    .from("jobs")
    .select("title, category, city, budget, is_volunteer")
    .eq("id", id)
    .maybeSingle();

  const badge = !job
    ? null
    : job.is_volunteer
      ? t.money.volunteer
      : job.budget != null
        ? `${job.budget} ${t.currency}`
        : t.money.toAgree;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "#0b4ea2",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 30, opacity: 0.85, letterSpacing: 2 }}>{SITE_NAME}</span>
          <span style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>
            {job ? job.title : SITE_NAME}
          </span>
        </div>
        {job && (
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <span style={{ fontSize: 34, opacity: 0.9 }}>
              {category(job.category)} · {job.city}
            </span>
            {badge && (
              <span
                style={{
                  fontSize: 30,
                  fontWeight: 600,
                  padding: "10px 24px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.16)",
                }}
              >
                {badge}
              </span>
            )}
          </div>
        )}
      </div>
    ),
    size,
  );
}
