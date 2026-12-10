import Link from "next/link";
import { signIn } from "@/app/auth/actions";
import { getI18n, pageTitle } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { Plaque } from "@/components/plaque";

export const generateMetadata = pageTitle("login");

export default async function LoginPage({ searchParams }: { searchParams: PageParams }) {
  const { t, titlePlate } = await getI18n();
  return (
    <div className="mx-auto max-w-sm">
      <Flash params={await searchParams} />
      <Plaque text={titlePlate("login")} size="md" />
      <form action={signIn} className="card mt-2 space-y-5">
        <div>
          <label className="label" htmlFor="phone">{t.auth.phone}</label>
          {/* type="text", not "tel": accounts made before phone login type their email here. */}
          <input className="input num" id="phone" name="phone" type="text" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="22 123 456" required />
        </div>
        <div>
          <label className="label" htmlFor="password">{t.auth.password}</label>
          <input className="input" id="password" name="password" type="password" dir="ltr" autoComplete="current-password" required />
        </div>
        <button className="btn w-full" type="submit">{t.auth.login}</button>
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
      <p className="hint mt-4">{t.auth.forgotNoReset}</p>
      <p className="mt-3 text-[0.9375rem] text-soft">
        {t.auth.noAccount} <Link className="link" href="/signup">{t.auth.signup}</Link>
      </p>
    </div>
  );
}
