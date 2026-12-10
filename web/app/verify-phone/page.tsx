import { resendCode, verifyPhone } from "@/app/auth/actions";
import { getI18n, pageTitle } from "@/lib/i18n";
import { Flash, type PageParams } from "@/components/flash";
import { Plaque } from "@/components/plaque";

export const generateMetadata = pageTitle("verifyPhone");

export default async function VerifyPhonePage({ searchParams }: { searchParams: PageParams }) {
  const params = await searchParams;
  const { t, titlePlate } = await getI18n();
  const phone = typeof params.phone === "string" ? params.phone : "";

  return (
    <div className="mx-auto max-w-sm">
      <Flash params={params} />
      <Plaque text={titlePlate("verifyPhone")} size="md" />
      <p className="hint mt-2">{t.auth.verifyHint(phone)}</p>
      <form action={verifyPhone} className="card mt-2 space-y-5">
        <input type="hidden" name="phone" value={phone} />
        <div>
          <label className="label" htmlFor="code">{t.auth.code}</label>
          <input
            className="input num"
            id="code"
            name="code"
            type="text"
            inputMode="numeric"
            dir="ltr"
            maxLength={6}
            autoComplete="one-time-code"
            autoFocus
            required
          />
        </div>
        <button className="btn w-full" type="submit">{t.auth.verify}</button>
      </form>
      <form action={resendCode} className="mt-3">
        <input type="hidden" name="phone" value={phone} />
        <button className="btn-ghost w-full" type="submit">{t.auth.resendCode}</button>
      </form>
    </div>
  );
}
