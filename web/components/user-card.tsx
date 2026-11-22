import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import type { CardUser } from "@/lib/site";
import { StarIcon } from "./icons";

// The score on a small plate. Scores under 70 get the unfilled plate.
export function ScorePlate({ score, label, size = "sm" }: { score: number; label: string; size?: "sm" | "lg" }) {
  return (
    <span
      role="img"
      aria-label={label}
      className={`plate plate-sm num inline-flex items-center justify-center justify-self-end leading-none ${
        score >= 70 ? "" : "plate-hollow"
      } ${size === "lg" ? "h-12 min-w-14 px-2 text-xl" : "h-8 min-w-11 px-2 text-sm"}`}
    >
      {score}
    </span>
  );
}

export function Stars({ value, label }: { value: number; label: string }) {
  const full = Math.round(value);
  return (
    <span role="img" aria-label={label} className="inline-flex items-center gap-px align-[-2px]">
      {[1, 2, 3, 4, 5].map((n) => <StarIcon key={n} filled={n <= full} />)}
    </span>
  );
}

// The card shown wherever one user needs to judge another. With `headless`
// the name is left out, for pages that already carry it as their heading.
export async function UserCard({
  user,
  headless = false,
  children,
}: {
  user: CardUser;
  headless?: boolean;
  children?: React.ReactNode;
}) {
  const { t, date, tier } = await getI18n();
  const stats = user.stats;
  const score = stats ? Math.round(Number(stats.score)) : null;
  const initials =
    user.full_name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "?";
  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <div
          aria-hidden
          className="flex size-12 shrink-0 items-center justify-center rounded-md bg-enamel-tint text-base font-bold text-enamel-deep"
        >
          {initials}
        </div>
        <div className="min-w-0 grow">
          {!headless && (
            <p className="truncate text-base font-semibold">
              <Link href={`/users/${user.id}`} className="underline-offset-[3px] hover:text-enamel-deep hover:underline">
                <bdi>{user.full_name || t.card.unnamed}</bdi>
              </Link>
            </p>
          )}
          <p className="text-sm text-soft">
            <bdi>{t.roles[user.role]}</bdi>
            {user.city && <> · <bdi>{user.city}</bdi></>} ·{" "}
            <bdi className="whitespace-nowrap">{t.card.joined(date(user.created_at))}</bdi>
          </p>
          {stats && (
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              {stats.rating_count > 0 && stats.rating_avg != null ? (
                <span className="whitespace-nowrap">
                  <Stars value={Number(stats.rating_avg)} label={t.card.stars(Number(stats.rating_avg).toFixed(1))} />{" "}
                  <span className="num font-semibold">{Number(stats.rating_avg).toFixed(1)}</span>{" "}
                  <span className="num text-soft">({stats.rating_count})</span>
                </span>
              ) : (
                <span className="text-soft">{t.card.noReviews}</span>
              )}
              <span>{t.card.jobsDone(stats.jobs_completed)}</span>
              <span className="tag">{tier(stats.jobs_completed)}</span>
            </p>
          )}
        </div>
        {score != null && (
          <div className="shrink-0 text-center">
            <ScorePlate score={score} label={t.card.scoreOf(score)} size="lg" />
            <p aria-hidden className="mt-1 text-xs font-medium text-soft">{t.card.score}</p>
          </div>
        )}
      </div>
      {children && <div className="mt-4 border-t border-line pt-4 text-[0.9375rem]">{children}</div>}
    </div>
  );
}
