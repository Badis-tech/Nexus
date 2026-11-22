import Link from "next/link";
import { requireViewer } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { Icon } from "@/components/icons";
import { Plaque } from "@/components/plaque";
import { signOut } from "@/app/auth/actions";
import { changePassword, changePlan, deleteAccount, updateProfile } from "@/app/account/actions";
import { getCategories } from "@/lib/categories";
import { PLANS } from "@/lib/plans";
import { formatPhone, phoneFromLogin } from "@/lib/phone";
import type { Plan } from "@/lib/site";

export const generateMetadata = pageTitle("account");

export default async function AccountPage({ searchParams }: { searchParams: PageParams }) {
  const { supabase, userId, email, profile } = await requireViewer();
  const { t, date, category, titlePlate } = await getI18n();
  const [categories, { data: contact }, { data: payments }] = await Promise.all([
    getCategories(),
    supabase.from("private_contacts").select("phone").eq("user_id", userId).maybeSingle(),
    supabase.from("payments").select("id, plan, amount, currency, status, created_at").order("created_at", { ascending: false }).limit(20),
  ]);
  // What this person types to log in: their sign-up number, or an older account's email.
  const loginPhone = phoneFromLogin(email);
  const plan = PLANS[profile.role].find((p) => p.id === profile.plan)!;
  const hasPro = PLANS[profile.role].some((p) => p.id === "pro");

  return (
    <div className="mx-auto max-w-xl">
      <Flash params={await searchParams} />
      <Plaque text={titlePlate("account")} sub={<span dir="ltr" className="num">{loginPhone ? formatPhone(loginPhone) : email}</span>} />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <Link href={`/users/${userId}`} className="link text-[0.9375rem]">{t.account.publicCard}</Link>
        <form action={signOut}>
          <button className="btn-ghost" type="submit">{t.account.logout}</button>
        </form>
      </div>

      <div className="mt-3 space-y-2">
        <section className="card">
          <h2 className="text-lg font-bold">{t.account.profile}</h2>
          <p className="mb-4 text-sm text-soft">{t.account.accountType[profile.role]}</p>
          <form action={updateProfile} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="full_name">{t.account.name}</label>
                <input className="input" id="full_name" name="full_name" maxLength={80} required autoComplete="name" defaultValue={profile.full_name} />
              </div>
              <div>
                <label className="label" htmlFor="city">{t.account.city}</label>
                <input className="input" id="city" name="city" maxLength={80} autoComplete="address-level2" defaultValue={profile.city} />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="phone">{t.account.phone}</label>
              <input className="input num" id="phone" name="phone" type="tel" dir="ltr" maxLength={30} autoComplete="tel" aria-describedby="phone-hint" defaultValue={contact?.phone ?? ""} />
              <p className="hint" id="phone-hint">{t.account.phoneHint}</p>
            </div>
            <div>
              <label className="label" htmlFor="bio">{t.account.bio}</label>
              <textarea className="input" id="bio" name="bio" rows={3} maxLength={1000} defaultValue={profile.bio} />
            </div>
            {profile.role !== "employer" && (
              <fieldset>
                <legend className="label">{t.account.skills}</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {categories.map((c) => (
                    <label key={c} className="choice items-center gap-2.5 px-3 py-2 text-[0.9375rem]">
                      <input type="checkbox" name="skills" value={c} defaultChecked={profile.skills.includes(c)} />
                      {category(c)}
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            <button className="btn w-full sm:w-auto" type="submit">{t.account.save}</button>
          </form>
        </section>

        <section className="card scroll-mt-4" id="plan">
          <h2 className="text-lg font-bold">{t.account.plan}</h2>
          <p className="mt-1">
            <span className="font-semibold">{t.pricing.planNames[plan.id]}</span>
            {" · "}
            <span className="num">{plan.price} {t.currency} {t.pricing.perMonth}</span>
          </p>
          <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
            {t.pricing.features[profile.role][plan.id].map((f) => (
              <li key={f} className="flex gap-2">
                <Icon name="check" size={18} className="mt-0.5 text-enamel" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          {hasPro && (
            <div className="mt-4">
              {profile.plan === "free" ? (
                <Link href="/checkout" className="btn w-full sm:w-auto">{t.account.upgrade}</Link>
              ) : (
                <form action={changePlan}>
                  <input type="hidden" name="plan" value="free" />
                  <button className="btn-ghost w-full sm:w-auto" type="submit">{t.account.switchFree}</button>
                </form>
              )}
            </div>
          )}
          {payments && payments.length > 0 && (
            <>
              <h3 className="mt-6 text-sm font-semibold text-soft">{t.account.payments}</h3>
              <ul className="mt-1 divide-y divide-line text-[0.9375rem]">
                {payments.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                    <span>{date(p.created_at)} · {t.pricing.planNames[p.plan as Plan] ?? p.plan}</span>
                    <span className="flex items-center gap-2">
                      <span className="num font-semibold">{p.amount} {p.currency}</span>
                      <span className="tag">{p.status}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        <section className="card">
          <h2 className="mb-3 text-lg font-bold">{t.account.password}</h2>
          <form action={changePassword} className="space-y-4">
            <div>
              <label className="label" htmlFor="current">{t.account.currentPassword}</label>
              <input className="input" id="current" name="current" type="password" dir="ltr" autoComplete="current-password" required />
            </div>
            <div>
              <label className="label" htmlFor="password">{t.account.newPassword}</label>
              <input className="input" id="password" name="password" type="password" dir="ltr" minLength={8} autoComplete="new-password" required aria-describedby="password-hint" />
              <p className="hint" id="password-hint">{t.auth.min8}</p>
            </div>
            <button className="btn-ghost w-full sm:w-auto" type="submit">{t.account.changePassword}</button>
          </form>
        </section>

        <section className="card border-signal-deep/40">
          <h2 className="text-lg font-bold">{t.account.deleteTitle}</h2>
          <p className="mt-1 mb-4 max-w-[65ch] text-[0.9375rem] text-soft">{t.account.deleteWarning}</p>
          <form action={deleteAccount} className="grid gap-3 sm:flex sm:items-end">
            <div>
              <label className="label" htmlFor="confirm">{t.account.deleteLabel}</label>
              <input className="input" id="confirm" name="confirm" dir="ltr" autoComplete="off" autoCapitalize="characters" required />
            </div>
            <button className="btn-danger" type="submit">{t.account.deleteButton}</button>
          </form>
        </section>
      </div>
    </div>
  );
}
