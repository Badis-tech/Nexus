import Link from "next/link";
import { redirect } from "next/navigation";
import { getViewer } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";
import { JOB_COLUMNS, JOB_POSTER, type Job } from "@/lib/site";
import { getCategories } from "@/lib/categories";
import { JobCard } from "@/components/job-card";
import { Flash, Note, type PageParams } from "@/components/flash";
import { Icon } from "@/components/icons";
import { Plaque } from "@/components/plaque";

const PAGE_SIZE = 20;

export default async function HomePage({ searchParams }: { searchParams: PageParams }) {
  const params = await searchParams;
  const { supabase, profile } = await getViewer();
  // Employers hire, so their home is the worker list; their own jobs are on the dashboard.
  if (profile?.role === "employer") redirect("/workers");
  const { t, category: categoryName, titlePlate, cityPlate } = await getI18n();
  const categories = await getCategories();
  const one = (k: string) => (typeof params[k] === "string" ? (params[k] as string).trim() : "");
  const q = one("q");
  const category = one("category");
  const city = one("city");
  const before = one("before");
  // Volunteers start on volunteer jobs: those are the ones they can join.
  const kind = one("kind") || (profile?.role === "volunteer" ? "volunteer" : "all");
  // On phones the category and city fields open from the Filters button.
  const filtersOpen = one("filters") === "1" || Boolean(category || city);

  // Keyset pagination: "older than the last job you saw" stays fast at any
  // depth, unlike page numbers with OFFSET.
  let query = supabase
    .from("jobs")
    .select(`${JOB_COLUMNS}, ${JOB_POSTER}`)
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(PAGE_SIZE + 1);
  if (q) query = query.textSearch("search", q, { type: "websearch", config: "simple" });
  if (category) query = query.eq("category", category);
  if (city) query = query.ilike("city", `%${city.replace(/[%_\\]/g, "\\$&")}%`);
  if (kind === "volunteer") query = query.eq("is_volunteer", true);
  if (kind === "paid") query = query.eq("is_volunteer", false);
  if (before && !Number.isNaN(Date.parse(before))) query = query.lt("created_at", before);
  const { data, error } = await query;
  const rows = (data ?? []) as unknown as Job[];
  const jobs = rows.slice(0, PAGE_SIZE);
  const hasMore = rows.length > PAGE_SIZE;

  // The current search, with some values replaced. Empty values are left out.
  const href = (over: Record<string, string>) => {
    const sp = new URLSearchParams();
    const all = { q, category, city, kind: one("kind"), filters: one("filters"), ...over };
    for (const [k, v] of Object.entries(all)) if (v) sp.set(k, v);
    const s = sp.toString();
    return s ? `/?${s}` : "/";
  };
  const searching = Boolean(q || category || city);
  const kinds = [
    { value: "all", label: t.home.kindAll },
    { value: "paid", label: t.home.kindPaid },
    { value: "volunteer", label: t.home.kindVolunteer },
  ];

  return (
    <>
      <Flash params={params} />
      <Plaque
        text={city ? cityPlate(city) : titlePlate("jobs")}
        sub={city ? `${t.titles.jobs} · ${t.home.newest}` : profile ? t.home.newest : t.home.pitchTitle}
      />

      <form method="get" role="search" className="mt-3">
        {one("kind") && <input type="hidden" name="kind" value={kind} />}
        <div className="flex gap-2">
          <div className="relative grow">
            <label htmlFor="q" className="sr-only">{t.home.search}</label>
            <input
              className="input pe-12"
              type="search"
              enterKeyHint="search"
              id="q"
              name="q"
              defaultValue={q}
              placeholder={t.home.searchPlaceholder}
            />
            <button
              type="submit"
              aria-label={t.home.search}
              className="absolute end-0.5 top-0.5 flex size-10 items-center justify-center rounded text-enamel transition-colors duration-150 hover:bg-enamel-tint"
            >
              <Icon name="search" />
            </button>
          </div>
          {!filtersOpen && (
            <Link href={href({ filters: "1" })} className="btn-ghost md:hidden">
              <Icon name="filter" size={18} />
              {t.home.filters}
            </Link>
          )}
        </div>
        <div className={`mt-2 grid-cols-2 gap-2 md:grid md:grid-cols-[1fr_1fr_auto] ${filtersOpen ? "grid" : "hidden"}`}>
          <div>
            <label htmlFor="category" className="sr-only">{t.home.category}</label>
            <select className="input" id="category" name="category" defaultValue={category}>
              <option value="">{t.home.allCategories}</option>
              {categories.map((c) => <option key={c} value={c}>{categoryName(c)}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="city" className="sr-only">{t.home.city}</label>
            <input className="input" id="city" name="city" defaultValue={city} placeholder={t.home.city} />
          </div>
          <button className="btn col-span-2 md:col-span-1" type="submit">{t.home.search}</button>
        </div>
      </form>

      <nav aria-label={t.home.type} className="mt-2 flex gap-6 border-b border-line">
        {kinds.map((k) => {
          const active = kind === k.value;
          return (
            <Link
              key={k.value}
              href={href({ kind: k.value })}
              aria-current={active ? "true" : undefined}
              className={`-mb-px flex min-h-11 items-center border-b-[3px] text-[0.9375rem] transition-colors duration-150 ${
                active ? "border-enamel font-semibold text-enamel" : "border-transparent font-medium text-soft hover:text-ink"
              }`}
            >
              {k.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-3">
        {error ? (
          <Note tone="error" live>{t.home.loadError}</Note>
        ) : jobs.length === 0 ? (
          <div className="card">
            <p className="text-soft">{t.home.empty}</p>
            {searching && <Link href={href({ q: "", category: "", city: "", filters: "" })} className="btn-ghost mt-3">{t.home.clear}</Link>}
          </div>
        ) : (
          <>
            <h2 className="sr-only">{t.titles.jobs}</h2>
            <ul className="space-y-2">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </ul>
            {(before || hasMore) && (
              <div className="mt-4 flex flex-wrap gap-2">
                {before && <Link href={href({})} className="btn-ghost">{t.home.backNewest}</Link>}
                {hasMore && (
                  <Link href={href({ before: jobs[jobs.length - 1].created_at })} className="btn-ghost">
                    {t.home.older}
                    <Icon name="chevron" size={18} className="rtl:-scale-x-100" />
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {!profile && (
        <section className="card mt-6">
          <h2 className="text-base leading-snug font-semibold text-balance">{t.home.join}</h2>
          <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-soft">{t.home.pitch}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <Link href="/signup?role=employer" className="btn">{t.home.needJob}</Link>
            <Link href="/signup?role=worker" className="btn-ghost">{t.home.offer}</Link>
            <Link href="/signup?role=volunteer" className="btn-ghost">{t.home.volunteer}</Link>
          </div>
          <Link href="/how-it-works" className="link mt-3 inline-flex items-center gap-1 text-[0.9375rem]">
            <Icon name="help" size={18} />
            {t.home.howLink}
          </Link>
        </section>
      )}
    </>
  );
}
