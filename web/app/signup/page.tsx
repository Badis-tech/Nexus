import Link from "next/link";
import { signUp } from "@/app/auth/actions";
import { getCategories } from "@/lib/categories";
import { getI18n, pageTitle } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { Plaque } from "@/components/plaque";
import { ROLES } from "@/lib/site";

export const generateMetadata = pageTitle("signup");

export default async function SignupPage({ searchParams }: { searchParams: PageParams }) {
  const params = await searchParams;
  const [{ t, titlePlate, category }, categories] = await Promise.all([getI18n(), getCategories()]);
  const preset = typeof params.role === "string" ? params.role : "";
  return (
    <div className="mx-auto max-w-md">
      <Flash params={params} />
      <Plaque text={titlePlate("signup")} size="md" />
      <form action={signUp} className="card mt-2 space-y-5">
        <fieldset>
          <legend className="label">{t.auth.joiningAs}</legend>
          <div className="space-y-2">
            {ROLES.map((role) => (
              <label key={role} className="choice">
                <input type="radio" name="role" value={role} required defaultChecked={preset === role} className="mt-0.5" />
                <span>
                  <span className="block font-semibold">{t.roles[role]}</span>
                  <span className="block text-sm text-soft">{t.roleBlurbs[role]}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="hint">{t.auth.typeFixed}</p>
        </fieldset>
        <div>
          <label className="label" htmlFor="full_name">{t.auth.name}</label>
          <input className="input" id="full_name" name="full_name" autoComplete="name" maxLength={80} required />
        </div>
        {/* Hidden for employers by CSS (.trade-pick in globals.css); the server ignores it for them too. */}
        <fieldset className="trade-pick">
          <legend className="label">{t.auth.trade}</legend>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <label key={c} className="choice items-center gap-2.5 px-3 py-2 text-[0.9375rem]">
                <input type="checkbox" name="skills" value={c} />
                {category(c)}
              </label>
            ))}
          </div>
          <p className="hint">{t.auth.tradeHint}</p>
        </fieldset>
        <div>
          <label className="label" htmlFor="phone">{t.auth.phone}</label>
          <input className="input num" id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" placeholder="22 123 456" required aria-describedby="phone-hint" />
          <p className="hint" id="phone-hint">{t.auth.phoneHint}</p>
        </div>
        <div>
          <label className="label" htmlFor="password">{t.auth.password}</label>
          <input className="input" id="password" name="password" type="password" dir="ltr" autoComplete="new-password" minLength={8} required aria-describedby="password-hint" />
          <p className="hint" id="password-hint">{t.auth.min8NoReset}</p>
        </div>
        <button className="btn w-full" type="submit">{t.auth.create}</button>
      </form>
      <div className="my-4 flex items-center gap-3 text-sm text-soft">
        <span className="h-px flex-1 bg-line" />
        {t.auth.orDivider}
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="space-y-2">
        <a className="btn-ghost block w-full text-center" href="/auth/oauth?provider=google">{t.auth.continueGoogle}</a>
        <a className="btn-ghost block w-full text-center" href="/auth/oauth?provider=facebook">{t.auth.continueFacebook}</a>
      </div>
      <p className="mt-4 text-[0.9375rem] text-soft">
        {t.auth.haveAccount} <Link className="link" href="/login">{t.auth.login}</Link>
      </p>
      <p className="mt-2 text-[0.9375rem]">
        <Link className="link" href="/how-it-works">{t.home.howLink}</Link>
      </p>
    </div>
  );
}
