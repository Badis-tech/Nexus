import { redirect } from "next/navigation";
import { requireViewer } from "@/lib/auth";
import { getCategories } from "@/lib/categories";
import { getI18n, pageTitle } from "@/lib/i18n";
import { UserCard } from "@/components/user-card";
import { Note, type PageParams } from "@/components/flash";
import { Plaque } from "@/components/plaque";
import { STATS_COLUMNS, type CardUser, type Stats } from "@/lib/site";

export const generateMetadata = pageTitle("workers");

const PAGE_SIZE = 30;

type Row = Stats & { user: Omit<CardUser, "stats"> & { bio: string; skills: string[] } };

// Employers browse workers and volunteers here, best score first.
export default async function WorkersPage({ searchParams }: { searchParams: PageParams }) {
  const { supabase, profile } = await requireViewer();
  if (profile.role !== "employer") redirect("/");
  const { t, category, titlePlate } = await getI18n();

  const params = await searchParams;
  const one = (k: string) => (typeof params[k] === "string" ? (params[k] as string).trim() : "");
  const skill = one("skill");
  const city = one("city");
  const who = one("who") || "all";
  const categories = await getCategories();

  // Read from user_stats so the list can be sorted by score in the database.
  let query = supabase
    .from("user_stats")
    .select(`${STATS_COLUMNS}, user:profiles!inner(id, full_name, role, city, created_at, bio, skills)`)
    .in("user.role", who === "worker" ? ["worker"] : who === "volunteer" ? ["volunteer"] : ["worker", "volunteer"])
    .order("score", { ascending: false })
    .limit(PAGE_SIZE);
  if (skill) query = query.contains("user.skills", [skill]);
  if (city) query = query.ilike("user.city", `%${city.replace(/[%_\\]/g, "\\$&")}%`);
  const { data, error } = await query;
  const rows = (data ?? []) as unknown as Row[];

  return (
    <>
      <Plaque text={titlePlate("workers")} />
      <p className="mt-2 text-sm text-soft">{t.workers.intro}</p>

      <form method="get" role="search" className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
        <div>
          <label className="sr-only" htmlFor="skill">{t.workers.skill}</label>
          <select className="input" id="skill" name="skill" defaultValue={skill}>
            <option value="">{t.workers.anySkill}</option>
            {categories.map((c) => <option key={c} value={c}>{category(c)}</option>)}
          </select>
        </div>
        <div>
          <label className="sr-only" htmlFor="city">{t.workers.city}</label>
          <input className="input" id="city" name="city" defaultValue={city} placeholder={t.workers.city} />
        </div>
        <div className="col-span-2 lg:col-span-1">
          <label className="sr-only" htmlFor="who">{t.workers.show}</label>
          <select className="input" id="who" name="who" defaultValue={who}>
            <option value="all">{t.workers.all}</option>
            <option value="worker">{t.workers.workersOnly}</option>
            <option value="volunteer">{t.workers.volunteersOnly}</option>
          </select>
        </div>
        <button className="btn col-span-2 lg:col-span-1" type="submit">{t.workers.search}</button>
      </form>

      <div className="mt-4">
        {error ? (
          <Note tone="error" live>{t.workers.loadError}</Note>
        ) : rows.length === 0 ? (
          <p className="card text-soft">{t.workers.empty}</p>
        ) : (
          <ul className="space-y-2">
            {rows.map(({ user, ...stats }) => (
              <li key={user.id}>
                <UserCard user={{ ...user, stats }}>
                  {user.bio || user.skills.length > 0 ? (
                    <>
                      {user.bio && <p dir="auto" className="whitespace-pre-wrap">{user.bio}</p>}
                      {user.skills.length > 0 && (
                        <p className={`flex flex-wrap gap-1.5 ${user.bio ? "mt-3" : ""}`}>
                          {user.skills.map((k) => <span key={k} className="tag">{category(k)}</span>)}
                        </p>
                      )}
                    </>
                  ) : null}
                </UserCard>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
