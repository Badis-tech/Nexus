import Link from "next/link";
import { redirect } from "next/navigation";
import { requireViewer } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { changePlan } from "@/app/account/actions";
import { Note } from "@/components/flash";
import { Icon } from "@/components/icons";
import { Plaque } from "@/components/plaque";
import { PLANS } from "@/lib/plans";

export const generateMetadata = pageTitle("checkout");

export default async function CheckoutPage() {
  const { profile } = await requireViewer();
  const { t, titlePlate } = await getI18n();
  const pro = PLANS[profile.role].find((p) => p.id === "pro");
  if (!pro || profile.plan === "pro") redirect("/account");

  return (
    <div className="mx-auto max-w-md">
      <Plaque text={titlePlate("checkout")} size="md" />
      <div className="card mt-2">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold">{t.checkout.proFor[profile.role]}</p>
          <p className="whitespace-nowrap">
            <span className="num text-2xl font-bold">{pro.price}</span>{" "}
            <span className="text-sm text-soft">{t.currency} {t.pricing.perMonth}</span>
          </p>
        </div>
        <ul className="mt-3 mb-4 space-y-1.5 text-[0.9375rem]">
          {t.pricing.features[profile.role].pro.map((f) => (
            <li key={f} className="flex gap-2">
              <Icon name="check" size={18} className="mt-0.5 text-enamel" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <Note>{t.checkout.testMode}</Note>
        <form action={changePlan} className="grid gap-2 sm:flex">
          <input type="hidden" name="plan" value="pro" />
          <button className="btn" type="submit">{t.checkout.confirm}</button>
          <Link href="/pricing" className="btn-ghost">{t.checkout.back}</Link>
        </form>
      </div>
    </div>
  );
}
