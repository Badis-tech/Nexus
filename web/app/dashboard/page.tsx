import Link from "next/link";
import { requireViewer, monthStart } from "@/lib/auth";
import { getI18n, pageTitle, type TitleKey } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { JobCard } from "@/components/job-card";
import { Plaque } from "@/components/plaque";
import { withdrawApplication } from "@/app/jobs/actions";
import { MONTHLY_LIMIT } from "@/lib/plans";
import { CARD_COLUMNS, JOB_COLUMNS, type CardUser, type Job } from "@/lib/site";
import { UserCard } from "@/components/user-card";
import { ZoneMap } from "@/components/zone-map";
import { ZONES, jobInZone } from "@/lib/zones";

export const generateMetadata = pageTitle("yourJobs");

type RequestStatus = "pending" | "accepted" | "rejected" | "withdrawn" | "dropped";

export default async function DashboardPage({ searchParams }: { searchParams: PageParams }) {
  const { supabase, userId, profile } = await requireViewer();
  const { t, titlePlate } = await getI18n();
  const limit = profile.plan === "free" ? MONTHLY_LIMIT[profile.role] : null;
  const { data: me } = await supabase.from("profiles").select(CARD_COLUMNS).eq("id", userId).maybeSingle();

  let body: React.ReactNode;
  let used = 0;
  let zoneSection: React.ReactNode = null;

  if (profile.role === "worker") {
    const { data: openJobs } = await supabase
      .from("jobs")
      .select("id, title, city, lat, lng, is_volunteer")
      .eq("status", "open")
      .limit(500);
    const rows = (openJobs ?? []) as { id: string; title: string; city: string; lat: number | null; lng: number | null; is_volunteer: boolean }[];
    zoneSection = (
      <div className="mt-3">
        <h2 className="mb-2 text-lg font-bold">{t.dashboard.zonesTitle}</h2>
        <p className="hint mb-3">{t.dashboard.zonePinHint}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {ZONES.map((zone) => {
            const jobs = rows.filter((j) => jobInZone(j, zone));
            return <ZoneMap key={zone.key} zone={zone} jobs={jobs} label={t.dashboard.zoneJobs(jobs.length)} />;
          })}
        </div>
      </div>
    );
  }

  if (profile.role === "employer") {
    const { data } = await supabase
      .from("jobs")
      .select(`${JOB_COLUMNS}, applications(count)`)
      .eq("employer_id", userId)
      .order("created_at", { ascending: false });
    const jobs = (data ?? []) as (Job & { applications: { count: number }[] })[];
    used = jobs.filter((j) => j.created_at >= monthStart()).length;
    body =
      jobs.length === 0 ? (
        <div className="card">
          <p>{t.dashboard.noJobs}</p>
          <div className="mt-3 grid gap-2 sm:flex">
            <Link href="/jobs/new" className="btn">{t.dashboard.postJob}</Link>
            <Link href="/workers" className="btn-ghost">{t.dashboard.browseWorkers}</Link>
          </div>
        </div>
      ) : (
        <ul className="space-y-2">
          {jobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              extra={<p className="num font-medium">{t.dashboard.requests(job.applications[0]?.count ?? 0)}</p>}
            />
          ))}
        </ul>
      );
  } else {
    const { data } = await supabase
      .from("applications")
      .select(`id, status, created_at, job:jobs(${JOB_COLUMNS})`)
      .eq("applicant_id", userId)
      .order("created_at", { ascending: false });
    const apps = (data ?? []) as unknown as { id: string; status: RequestStatus; created_at: string; job: Job | null }[];
    used = apps.filter((a) => a.created_at >= monthStart()).length;
    body =
      apps.length === 0 ? (
        <div className="card">
          <p>{profile.role === "volunteer" ? t.dashboard.noJoined : t.dashboard.noApplications}</p>
          <Link href="/" className="btn mt-3 w-full sm:w-auto">{t.dashboard.browseJobs}</Link>
        </div>
      ) : (
        <ul className="space-y-2">
          {apps.map((a) =>
            a.job ? (
              <JobCard
                key={a.id}
                job={a.job}
                extra={
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p>
                      {t.dashboard.yourRequest}{" "}
                      <span className={`tag ${a.status === "accepted" ? "tag-blue" : ""}`}>
                        {t.requestStatus[a.status] ?? a.status}
                      </span>
                    </p>
                    {(a.status === "pending" || (a.status === "accepted" && a.job.status !== "done" && a.job.status !== "cancelled")) && (
                      <form action={withdrawApplication}>
                        <input type="hidden" name="application_id" value={a.id} />
                        <input type="hidden" name="back" value="dashboard" />
                        <button className="link min-h-11 text-start" type="submit">
                          {a.status === "accepted" ? t.dashboard.backOut : t.dashboard.withdraw}
                        </button>
                      </form>
                    )}
                  </div>
                }
              />
            ) : null,
          )}
        </ul>
      );
  }

  const title: TitleKey =
    profile.role === "employer" ? "yourJobs" : profile.role === "volunteer" ? "joinedJobs" : "applications";

  return (
    <>
      <Flash params={await searchParams} />
      <Plaque
        text={titlePlate(title)}
        sub={`${profile.full_name || t.dashboard.welcome} · ${t.roles[profile.role]} · ${
          profile.plan === "pro" ? t.dashboard.planPro : t.dashboard.planFree
        }`}
      />
      {zoneSection}
      {limit != null && (
        <p className="card mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[0.9375rem]">
          <span className="num">
            {profile.role === "employer" ? t.dashboard.usedPosts(used, limit) : t.dashboard.usedApplications(used, limit)}
          </span>
          <Link href="/pricing" className="link">{t.dashboard.upgrade}</Link>
        </p>
      )}
      {me && (
        <div className="mt-2">
          <UserCard user={me as unknown as CardUser} />
        </div>
      )}
      <div className="mt-5">{body}</div>
    </>
  );
}
