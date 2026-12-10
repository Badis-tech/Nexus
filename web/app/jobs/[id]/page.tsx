import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { Icon, StarIcon } from "@/components/icons";
import { Amount, JobStatus } from "@/components/job-card";
import { JobPhotoSection } from "@/components/job-photos";
import { Plaque } from "@/components/plaque";
import { UserCard } from "@/components/user-card";
import { CARD_COLUMNS, JOB_COLUMNS, JOB_PHOTO_COLUMNS, type CardUser, type Job, type JobPhoto } from "@/lib/site";
import {
  applyToJob,
  decideApplication,
  deleteJob,
  setJobStatus,
  submitReview,
  withdrawApplication,
} from "@/app/jobs/actions";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const { t, category } = await getI18n();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return { title: t.titles.job };
  const { supabase } = await getViewer();
  const { data } = await supabase.from("jobs").select(JOB_COLUMNS).eq("id", id).maybeSingle();
  const job = data as unknown as Job | null;
  if (!job) return { title: t.titles.job };

  const title = job.title;
  const description = `${category(job.category)} · ${job.city} — ${job.description}`.slice(0, 180);
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

interface Applicant {
  id: string;
  applicant_id: string;
  message: string;
  status: "pending" | "accepted" | "rejected" | "withdrawn" | "dropped";
  created_at: string;
  applicant: (CardUser & { bio: string; skills: string[] }) | null;
}

async function ReviewForm({ jobId, revieweeId, name }: { jobId: string; revieweeId: string; name: string }) {
  const { t } = await getI18n();
  return (
    <form action={submitReview} className="space-y-4">
      <input type="hidden" name="job_id" value={jobId} />
      <input type="hidden" name="reviewee_id" value={revieweeId} />
      <fieldset>
        <legend className="label">{t.job.reviewQuestion(name)}</legend>
        <div className="grid max-w-xs grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="choice items-center justify-center gap-1 px-0 py-2.5">
              <input type="radio" name="rating" value={n} required className="sr-only" />
              <span aria-hidden className="num font-semibold">{n}</span>
              <StarIcon filled size={15} />
              <span className="sr-only">{t.job.starsLabel(n)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor={`comment-${revieweeId}`}>{t.job.comment}</label>
        <textarea className="input" id={`comment-${revieweeId}`} name="comment" rows={2} maxLength={1000} />
      </div>
      <button className="btn w-full sm:w-auto" type="submit">{t.job.publish}</button>
      <p className="hint">{t.job.reviewNote}</p>
    </form>
  );
}

// The number that was private until the request was accepted. Tapping it calls.
function Phone({ label, value, missing }: { label: string; value: string | undefined; missing: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <Icon name="phone" size={18} className="text-enamel" />
      <span>{label}</span>
      {value ? (
        <a href={`tel:${value.replace(/[^\d+]/g, "")}`} dir="ltr" className="link num font-semibold">{value}</a>
      ) : (
        <span className="text-soft">{missing}</span>
      )}
    </p>
  );
}

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: PageParams;
}) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase, userId, profile } = await getViewer();
  const { t, date, category, cityPlate } = await getI18n();

  const { data } = await supabase.from("jobs").select(JOB_COLUMNS).eq("id", id).maybeSingle();
  const job = data as unknown as Job | null;
  if (!job) notFound();

  const [{ data: employerRow }, { data: photoRows }] = await Promise.all([
    supabase.from("profiles").select(CARD_COLUMNS).eq("id", job.employer_id).maybeSingle(),
    supabase.from("job_photos").select(JOB_PHOTO_COLUMNS).eq("job_id", id).order("created_at"),
  ]);
  const employer = employerRow as unknown as CardUser | null;
  const photos = (photoRows ?? []) as unknown as JobPhoto[];
  const briefPhotos = photos.filter((p) => p.kind === "brief");
  const donePhotos = photos.filter((p) => p.kind === "done");

  const isOwner = userId === job.employer_id;

  // Row level security decides what comes back: the owner sees every request,
  // an applicant sees only their own.
  let applications: Applicant[] = [];
  const reviewed = new Set<string>();
  if (userId) {
    const [apps, mineReviews] = await Promise.all([
      supabase
        .from("applications")
        .select(`id, applicant_id, message, status, created_at, applicant:profiles(${CARD_COLUMNS}, bio, skills)`)
        .eq("job_id", id)
        .order("created_at"),
      supabase.from("reviews").select("reviewee_id").eq("job_id", id).eq("reviewer_id", userId),
    ]);
    applications = (apps.data ?? []) as unknown as Applicant[];
    for (const r of mineReviews.data ?? []) reviewed.add(r.reviewee_id);
  }
  const mine = applications.find((a) => a.applicant_id === userId) ?? null;

  // Phone numbers are only readable once a request is accepted.
  const phones = new Map<string, string>();
  const accepted = applications.filter((a) => a.status === "accepted");
  if (accepted.length > 0) {
    const ids = isOwner ? accepted.map((a) => a.applicant_id) : [job.employer_id];
    const res = await supabase.from("private_contacts").select("user_id, phone").in("user_id", ids);
    for (const row of res.data ?? []) phones.set(row.user_id, row.phone);
  }

  const active = job.status === "open" || job.status === "assigned";
  const canApply =
    profile &&
    !isOwner &&
    !mine &&
    job.status === "open" &&
    (profile.role === "worker" || (profile.role === "volunteer" && job.is_volunteer));
  const shown = isOwner ? applications.filter((a) => a.status !== "withdrawn") : [];
  // A finished job, or one with someone accepted and then cancelled, has nothing left to do.
  const hasOwnerActions = active || (job.status === "cancelled" && accepted.length === 0);

  // Mirrors `private.can_add_job_photo`: brief photos while the employer is
  // still gathering applicants, done photos once someone is on the job.
  const canUploadBrief = isOwner && active;
  const canUploadDone =
    (isOwner || mine?.status === "accepted") && (job.status === "assigned" || job.status === "done");

  return (
    <article className={canApply ? "pb-16 lg:pb-0" : undefined}>
      <Flash params={await searchParams} />
      <Plaque as="p" text={cityPlate(job.city)} sub={`${category(job.category)} · ${t.job.posted(date(job.created_at))}`} />

      <div className="card mt-2">
        <div className="flex items-start justify-between gap-3">
          <h1 dir="auto" className="text-xl leading-snug font-bold text-balance">{job.title}</h1>
          <Amount job={job} large />
        </div>
        <p className="mt-2">
          <JobStatus status={job.status} />
        </p>
        <p dir="auto" className="mt-4 max-w-[70ch] whitespace-pre-wrap">{job.description}</p>
        {job.lat !== null && job.lng !== null && (
          <p className="mt-2 text-[0.9375rem]">
            <a className="link" href={`https://www.google.com/maps?q=${job.lat},${job.lng}`} target="_blank" rel="noopener noreferrer">
              {t.newJob.viewOnMap}
            </a>
          </p>
        )}

        {isOwner && hasOwnerActions && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
            {active && accepted.length > 0 && (
              <form action={setJobStatus}>
                <input type="hidden" name="job_id" value={job.id} />
                <input type="hidden" name="status" value="done" />
                <button className="btn" type="submit">
                  <Icon name="check" size={18} />
                  {t.job.markDone}
                </button>
              </form>
            )}
            {active && (
              <form action={setJobStatus}>
                <input type="hidden" name="job_id" value={job.id} />
                <input type="hidden" name="status" value="cancelled" />
                <button className="btn-ghost" type="submit">
                  {accepted.length > 0 ? t.job.cancelLate : t.job.cancel}
                </button>
              </form>
            )}
            {job.status === "cancelled" && accepted.length === 0 && (
              <form action={setJobStatus}>
                <input type="hidden" name="job_id" value={job.id} />
                <input type="hidden" name="status" value="open" />
                <button className="btn-ghost" type="submit">{t.job.reopen}</button>
              </form>
            )}
            {(job.status === "open" || job.status === "cancelled") && accepted.length === 0 && (
              <details className="ms-auto open:ms-0 open:w-full">
                <summary className="btn-danger cursor-pointer list-none">{t.job.delete}</summary>
                <form action={deleteJob} className="mt-3">
                  <input type="hidden" name="job_id" value={job.id} />
                  <p className="mb-3 text-[0.9375rem] text-soft">{t.job.deleteWarning}</p>
                  <button className="btn-danger" type="submit">{t.job.deleteConfirm}</button>
                </form>
              </details>
            )}
          </div>
        )}
      </div>

      <JobPhotoSection jobId={job.id} kind="brief" photos={briefPhotos} canUpload={canUploadBrief} viewerId={userId} />
      <JobPhotoSection jobId={job.id} kind="done" photos={donePhotos} canUpload={canUploadDone} viewerId={userId} />

      {!isOwner && employer && (
        <section className="mt-5">
          <h2 className="mb-2 text-lg font-bold">{t.job.postedBy}</h2>
          <UserCard user={employer}>
            {mine?.status === "accepted" ? (
              <>
                <Phone label={t.job.phone} value={phones.get(job.employer_id)} missing={t.job.phoneMissing} />
                {job.status === "done" && (
                  <div className="mt-4">
                    {reviewed.has(job.employer_id) ? (
                      <p className="text-soft">{t.job.reviewedEmployer}</p>
                    ) : (
                      <ReviewForm jobId={job.id} revieweeId={job.employer_id} name={employer.full_name || t.job.thisEmployer} />
                    )}
                  </div>
                )}
              </>
            ) : null}
          </UserCard>
        </section>
      )}

      {!userId && job.status === "open" && (
        <div className="card mt-2">
          <p>{job.is_volunteer ? t.job.signedOutVolunteer : t.job.signedOut}</p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:flex">
            <Link href="/login" className="btn-ghost">{t.nav.login}</Link>
            <Link href={`/signup?role=${job.is_volunteer ? "volunteer" : "worker"}`} className="btn">{t.nav.signup}</Link>
          </div>
        </div>
      )}

      {profile?.role === "volunteer" && !job.is_volunteer && !isOwner && (
        <p className="card mt-2 text-soft">{t.job.paidOnly}</p>
      )}

      {canApply && (
        <form action={applyToJob} id="apply" className="peer card mt-2 scroll-mt-4 space-y-4">
          <input type="hidden" name="job_id" value={job.id} />
          <div>
            <label className="label" htmlFor="message">
              {job.is_volunteer ? t.job.messageOrganiser : t.job.messageEmployer}
            </label>
            <textarea className="input" id="message" name="message" rows={3} maxLength={1000} placeholder={t.job.messagePlaceholder} />
          </div>
          <button className="btn w-full sm:w-auto" type="submit">{job.is_volunteer ? t.job.join : t.job.apply}</button>
        </form>
      )}

      {/* Phones: the action stays above the tab bar until the form itself is in use. */}
      {canApply && (
        <div className="fixed inset-x-0 bottom-[calc(4rem+1px+env(safe-area-inset-bottom))] z-20 border-t border-line bg-surface px-4 py-2 peer-focus-within:hidden lg:hidden">
          <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
            <Amount job={job} />
            <a href="#apply" className="btn grow">{job.is_volunteer ? t.job.join : t.job.apply}</a>
          </div>
        </div>
      )}

      {mine && !isOwner && (
        <div className="card mt-2">
          <p>
            {t.job.yourRequest}{" "}
            <span className={`tag ${mine.status === "accepted" ? "tag-blue" : ""}`}>{t.requestStatus[mine.status]}</span>
          </p>
          {(mine.status === "pending" || (mine.status === "accepted" && active)) && (
            <form action={withdrawApplication} className="mt-3">
              <input type="hidden" name="application_id" value={mine.id} />
              <input type="hidden" name="job_id" value={job.id} />
              <button className="btn-ghost w-full sm:w-auto" type="submit">
                {mine.status === "accepted" ? t.job.backOut : t.job.withdraw}
              </button>
            </form>
          )}
        </div>
      )}

      {isOwner && (
        <section className="mt-6">
          <h2 className="num mb-2 text-lg font-bold">{t.job.requests(shown.length)}</h2>
          {shown.length === 0 ? (
            <p className="card text-soft">{t.job.noRequests}</p>
          ) : (
            <ul className="space-y-2">
              {shown.map((a) =>
                a.applicant ? (
                  <li key={a.id}>
                    <UserCard user={a.applicant}>
                      <p className="flex flex-wrap items-center gap-1.5">
                        <span className={`tag ${a.status === "accepted" ? "tag-blue" : ""}`}>{t.requestStatus[a.status]}</span>
                        {a.applicant.skills?.map((k) => <span key={k} className="tag tag-quiet">{category(k)}</span>)}
                      </p>
                      {a.message && <p dir="auto" className="mt-3 rounded-md bg-ground p-3 whitespace-pre-wrap">{a.message}</p>}
                      {a.status === "accepted" && (
                        <div className="mt-3">
                          <Phone label={t.job.phone} value={phones.get(a.applicant_id)} missing={t.job.phoneMissing} />
                        </div>
                      )}
                      {a.status === "pending" && job.status === "open" && (
                        <form action={decideApplication} className="mt-4 grid grid-cols-2 gap-2 sm:flex">
                          <input type="hidden" name="application_id" value={a.id} />
                          <input type="hidden" name="job_id" value={job.id} />
                          <button className="btn" name="decision" value="accept" type="submit">{t.job.accept}</button>
                          <button className="btn-ghost" name="decision" value="reject" type="submit">{t.job.decline}</button>
                        </form>
                      )}
                      {a.status === "accepted" && job.status === "done" && (
                        <div className="mt-4">
                          {reviewed.has(a.applicant_id) ? (
                            <p className="text-soft">{t.job.reviewed(a.applicant.full_name || t.job.them)}</p>
                          ) : (
                            <ReviewForm jobId={job.id} revieweeId={a.applicant_id} name={a.applicant.full_name || t.job.them} />
                          )}
                        </div>
                      )}
                    </UserCard>
                  </li>
                ) : null,
              )}
            </ul>
          )}
        </section>
      )}
    </article>
  );
}
