import Link from "next/link";
import { requireViewer, monthStart } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { createJob } from "@/app/jobs/actions";
import { Flash, type PageParams } from "@/components/flash";
import { Plaque } from "@/components/plaque";
import { getCategories } from "@/lib/categories";
import { MONTHLY_LIMIT } from "@/lib/plans";
import { LocationPicker } from "@/components/location-picker";

export const generateMetadata = pageTitle("postJob");

export default async function NewJobPage({ searchParams }: { searchParams: PageParams }) {
  const { supabase, userId, profile } = await requireViewer();
  const { t, category, titlePlate } = await getI18n();
  if (profile.role !== "employer") {
    return <p className="card">{t.newJob.employersOnly}</p>;
  }
  const categories = await getCategories();
  const limit = MONTHLY_LIMIT.employer!;
  const { count } = await supabase
    .from("jobs")
    .select("id", { count: "exact", head: true })
    .eq("employer_id", userId)
    .gte("created_at", monthStart());
  const used = count ?? 0;
  const blocked = profile.plan === "free" && used >= limit;

  return (
    <div className="mx-auto max-w-xl">
      <Flash params={await searchParams} />
      <Plaque text={titlePlate("postJob")} sub={profile.plan === "free" ? <span className="num">{t.newJob.used(used, limit)}</span> : undefined} />
      {blocked ? (
        <div className="card mt-2">
          <p>{t.newJob.blocked(limit)}</p>
          <Link href="/pricing" className="btn mt-3 w-full sm:w-auto">{t.newJob.seePlans}</Link>
        </div>
      ) : (
        <>
          <form action={createJob} encType="multipart/form-data" className="card mt-2 space-y-5">
            <div>
              <label className="label" htmlFor="title">{t.newJob.title}</label>
              <input className="input" id="title" name="title" minLength={3} maxLength={120} required placeholder={t.newJob.titlePlaceholder} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="category">{t.newJob.category}</label>
                <select className="input" id="category" name="category" required defaultValue="">
                  <option value="" disabled>{t.newJob.chooseOne}</option>
                  {categories.map((c) => <option key={c} value={c}>{category(c)}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="city">{t.newJob.city}</label>
                <input className="input" id="city" name="city" maxLength={80} required defaultValue={profile.city} autoComplete="address-level2" />
              </div>
            </div>
            <LocationPicker button={t.newJob.useLocation} added={t.newJob.locationAdded} failed={t.newJob.locationFailed} />
            <div>
              <label className="label" htmlFor="description">{t.newJob.description}</label>
              <textarea className="input" id="description" name="description" rows={5} maxLength={4000} required />
            </div>
            <div>
              <label className="label" htmlFor="budget">{t.newJob.budget(t.currency)}</label>
              <input className="input num max-w-48" id="budget" name="budget" type="number" min={0} step="0.01" inputMode="decimal" dir="ltr" />
            </div>
            <label className="choice text-[0.9375rem]">
              <input type="checkbox" name="is_volunteer" className="mt-0.5" />
              <span>{t.newJob.volunteer}</span>
            </label>
            <div>
              <label className="label" htmlFor="photos">{t.newJob.photos}</label>
              <input className="input" id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple aria-describedby="photos-hint" />
              <p className="hint" id="photos-hint">{t.newJob.photosHint}</p>
            </div>
            <button className="btn w-full sm:w-auto" type="submit">{t.newJob.submit}</button>
          </form>
          {profile.plan === "free" && (
            <p className="mt-3 text-[0.9375rem]">
              <Link href="/pricing" className="link">{t.newJob.unlimited}</Link>
            </p>
          )}
        </>
      )}
    </div>
  );
}
