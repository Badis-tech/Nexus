import Link from "next/link";
import { getI18n } from "@/lib/i18n";
import type { Job } from "@/lib/site";
import { ScorePlate } from "./user-card";

// What a job pays: a figure, "budget to agree", or a red plate for volunteer work.
export async function Amount({ job, large = false }: { job: Pick<Job, "budget" | "is_volunteer">; large?: boolean }) {
  const { t, number } = await getI18n();
  if (job.is_volunteer) {
    return (
      <span className="plate plate-sm plate-red plate-latin shrink-0 self-start px-2.5 py-1.5 text-xs leading-none whitespace-nowrap">
        {t.money.volunteer}
      </span>
    );
  }
  if (job.budget == null) {
    return <span className="max-w-28 shrink-0 self-start text-end text-sm font-medium text-soft">{t.money.toAgree}</span>;
  }
  return (
    <span className={`num shrink-0 self-start text-end leading-tight font-bold whitespace-nowrap ${large ? "text-2xl" : "text-lg"}`}>
      {number(job.budget)} <span className="text-xs font-medium text-soft">{t.currency}</span>
    </span>
  );
}

export async function JobStatus({ status }: { status: Job["status"] }) {
  const { t } = await getI18n();
  const tone = { open: "tag-blue", assigned: "", done: "tag-ink", cancelled: "tag-quiet tag-struck" }[status];
  return <span className={`tag ${tone}`}>{t.jobStatus[status]}</span>;
}

// One row of a job list. The whole row opens the job; anything passed as
// `extra` (a status line, a withdraw button) sits above that link.
export async function JobCard({ job, extra }: { job: Job; extra?: React.ReactNode }) {
  const { t, date, category } = await getI18n();
  const poster = job.employer;
  const score = poster?.stats ? Math.round(Number(poster.stats.score)) : null;
  return (
    <li className="card relative p-3 sm:p-4 transition-colors duration-150 hover:border-enamel">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 dir="auto" className="text-base leading-snug font-semibold">
            <Link href={`/jobs/${job.id}`} className="after:absolute after:inset-0 after:rounded-md">
              {job.title}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-soft">
            <bdi>{category(job.category)}</bdi> ·{" "}
            <Link
              href={`/?city=${encodeURIComponent(job.city)}`}
              aria-label={t.home.jobsIn(job.city)}
              className="relative z-10 underline decoration-edge decoration-1 underline-offset-[3px] hover:text-enamel-deep hover:decoration-enamel"
            >
              <bdi>{job.city}</bdi>
            </Link>{" "}
            · <bdi className="whitespace-nowrap">{date(job.created_at)}</bdi>
          </p>
        </div>
        <Amount job={job} />
      </div>
      {poster && (
        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-sm text-soft">
            <bdi className="font-medium text-ink">{poster.full_name || t.card.unnamed}</bdi>
            {poster.stats && <> · <bdi>{t.card.jobsDone(poster.stats.jobs_completed)}</bdi></>}
          </p>
          {score != null && <ScorePlate score={score} label={t.card.scoreOf(score)} />}
        </div>
      )}
      {job.status !== "open" && (
        <p className="mt-2.5">
          <JobStatus status={job.status} />
        </p>
      )}
      {extra && <div className="relative z-10 mt-3 border-t border-line pt-3 text-[0.9375rem]">{extra}</div>}
    </li>
  );
}
