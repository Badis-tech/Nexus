import { notFound } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { CARD_COLUMNS, type CardUser } from "@/lib/site";
import { Plaque } from "@/components/plaque";
import { Stars, UserCard } from "@/components/user-card";

export const generateMetadata = pageTitle("profile");

interface FullStats {
  jobs_posted: number;
  jobs_completed: number;
  jobs_cancelled_late: number;
  applications_sent: number;
  applications_accepted: number;
  jobs_dropped: number;
  avg_response_hours: number | null;
  profile_pct: number;
  score_rating: number;
  score_reliability: number;
  score_responsiveness: number;
  score_profile: number;
}

interface Review {
  id: string;
  rating: number;
  comment: string;
  created_at: string;
  reviewer: { full_name: string } | null;
}

// One part of the score: its value out of 100, its weight, and what feeds it.
function Bar({ label, value, weight, hint, aria }: { label: string; value: number; weight: string; hint: string; aria: string }) {
  const v = Math.round(Number(value));
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">
          {label} <span className="text-sm font-normal text-soft">· {weight}</span>
        </span>
        <span className="num font-bold">{v}</span>
      </div>
      <div className="mt-1.5 h-2 rounded-sm bg-ground" role="img" aria-label={aria}>
        <div className="h-2 rounded-sm bg-enamel" style={{ width: `${v}%` }} />
      </div>
      <p className="hint">{hint}</p>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="text-soft">{label}</dt>
      <dd className="num text-end font-semibold">{value}</dd>
    </div>
  );
}

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase, userId } = await getViewer();
  const { t, date, category } = await getI18n();

  const [{ data: user }, { data: extra }, { data: stats }, { data: reviewRows }] = await Promise.all([
    supabase.from("profiles").select(CARD_COLUMNS).eq("id", id).maybeSingle(),
    supabase.from("profiles").select("bio, skills").eq("id", id).maybeSingle(),
    supabase.from("user_stats").select("*").eq("user_id", id).maybeSingle(),
    supabase
      .from("reviews")
      .select("id, rating, comment, created_at, reviewer:profiles!reviews_reviewer_id_fkey(full_name)")
      .eq("reviewee_id", id)
      .order("created_at", { ascending: false })
      .limit(30),
  ]);
  if (!user) notFound();
  const card = user as unknown as CardUser;
  const s = stats as FullStats | null;
  const reviews = (reviewRows ?? []) as unknown as Review[];
  const isEmployer = card.role === "employer";
  const name = card.full_name || t.card.unnamed;
  const skills = (extra?.skills ?? []) as string[];

  return (
    <div className="mx-auto max-w-2xl">
      {/* A person's name is shown as they wrote it, on its own plate. */}
      <Plaque
        text={
          /[؀-ۿ]/.test(name)
            ? { ar: name, latin: null, latinLang: "fr", primary: "ar" }
            : { ar: null, latin: name, latinLang: "fr", primary: "latin" }
        }
      />
      <div className="mt-2">
        <UserCard user={card} headless>
          {extra?.bio ? <p dir="auto" className="max-w-[70ch] whitespace-pre-wrap">{extra.bio}</p> : <p className="text-soft">{t.user.noBio}</p>}
          {skills.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((k) => <span key={k} className="tag">{category(k)}</span>)}
            </p>
          )}
        </UserCard>
      </div>

      {s && (
        <>
          <section className="card mt-2">
            <h2 className="text-lg font-bold">{t.user.activity}</h2>
            <dl className="mt-1 divide-y divide-line text-[0.9375rem]">
              <Fact label={t.user.jobsDone} value={s.jobs_completed} />
              {isEmployer ? (
                <>
                  <Fact label={t.user.jobsPosted} value={s.jobs_posted} />
                  <Fact label={t.user.cancelledLate} value={s.jobs_cancelled_late} />
                  <Fact
                    label={t.user.answersIn}
                    value={
                      s.avg_response_hours == null
                        ? t.user.noData
                        : Number(s.avg_response_hours) < 1
                          ? t.user.underHour
                          : t.user.hours(Math.round(Number(s.avg_response_hours)))
                    }
                  />
                </>
              ) : (
                <>
                  <Fact label={t.user.requestsSent} value={s.applications_sent} />
                  <Fact label={t.user.backedOut} value={s.jobs_dropped} />
                </>
              )}
            </dl>
          </section>

          <section className="card mt-2">
            <h2 className="text-lg font-bold">{t.user.scoreTitle}</h2>
            <div className="mt-4 space-y-5">
              {(
                [
                  [t.user.reviews, 55, s.score_rating, t.user.reviewsHint],
                  [t.user.reliability, 25, s.score_reliability, t.user.reliabilityHint],
                  [t.user.responsiveness, 10, s.score_responsiveness, t.user.responsivenessHint],
                  [t.user.profile, 10, s.score_profile, userId === id ? t.user.profileHintOwn : t.user.profileHint],
                ] as const
              ).map(([label, weight, value, hint]) => (
                <Bar
                  key={label}
                  label={label}
                  weight={t.user.weight(weight)}
                  value={value}
                  hint={hint}
                  aria={t.user.barLabel(label, Math.round(Number(value)))}
                />
              ))}
            </div>
          </section>
        </>
      )}

      <section className="mt-6">
        <h2 className="num mb-2 text-lg font-bold">{t.user.reviewsTitle(reviews.length)}</h2>
        {reviews.length === 0 ? (
          <p className="card text-soft">{t.user.noReviews}</p>
        ) : (
          <ul className="space-y-2">
            {reviews.map((r) => (
              <li key={r.id} className="card">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <Stars value={r.rating} label={t.card.stars(String(r.rating))} />
                  <span className="font-medium">{r.reviewer?.full_name || t.user.formerMember}</span>
                  <span className="text-soft">{date(r.created_at)}</span>
                </p>
                {r.comment && <p dir="auto" className="mt-2 max-w-[70ch] whitespace-pre-wrap">{r.comment}</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
