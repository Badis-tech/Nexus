import Link from "next/link";
import { getViewer } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { Flash, Note, type PageParams } from "@/components/flash";
import { Icon } from "@/components/icons";
import { Plaque } from "@/components/plaque";
import { PLANS } from "@/lib/plans";
import type { Role } from "@/lib/site";

export const generateMetadata = pageTitle("plans");

export default async function PricingPage({ searchParams }: { searchParams: PageParams }) {
  const { profile } = await getViewer();
  const { t, titlePlate } = await getI18n();
  // Signed in: only the plans for your account type. Signed out: all of them.
  const roles: Role[] = profile ? [profile.role] : ["employer", "worker", "volunteer"];

  return (
    <>
      <Flash params={await searchParams} />
      <Plaque text={titlePlate("plans")} />
      <div className="mt-2">
        <Note>{t.pricing.testMode}</Note>
      </div>
      <div className="space-y-7">
        {roles.map((role) => (
          <section key={role}>
            <h2 className="mb-2 text-lg font-bold">{t.pricing.forRole[role]}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {PLANS[role].map((plan) => {
                const current = profile?.plan === plan.id;
                return (
                  <div key={plan.id} className={`card flex flex-col ${current ? "border-enamel outline outline-1 outline-enamel" : ""}`}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-bold">{t.pricing.planNames[plan.id]}</h3>
                      {current && <span className="tag tag-blue">{t.pricing.yourPlan}</span>}
                    </div>
                    <p className="mt-2">
                      <span className="num text-2xl font-bold">{plan.price}</span>{" "}
                      <span className="text-sm text-soft">{t.currency} {t.pricing.perMonth}</span>
                    </p>
                    <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
                      {t.pricing.features[role][plan.id].map((f) => (
                        <li key={f} className="flex gap-2">
                          <Icon name="check" size={18} className="mt-0.5 text-enamel" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    {!current && (
                      <div className="mt-auto pt-4">
                        {!profile ? (
                          <Link href={`/signup?role=${role}`} className={`${plan.id === "pro" ? "btn" : "btn-ghost"} w-full sm:w-auto`}>
                            {t.pricing.signup}
                          </Link>
                        ) : plan.id === "pro" ? (
                          <Link href="/checkout" className="btn w-full sm:w-auto">{t.pricing.upgrade}</Link>
                        ) : (
                          <Link href="/account#plan" className="btn-ghost w-full sm:w-auto">{t.pricing.manage}</Link>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
