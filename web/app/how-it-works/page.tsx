import Link from "next/link";
import { getViewer } from "@/lib/auth";
import { getI18n, pageTitle } from "@/lib/i18n";
import { ROLES } from "@/lib/site";
import { Icon } from "@/components/icons";
import { Plaque } from "@/components/plaque";

export const generateMetadata = pageTitle("howItWorks");

const ROLE_ICON = { employer: "jobs", worker: "workers", volunteer: "account" } as const;

// Numbered steps, each number on a small plate like a house number.
function Steps({ title, steps }: { title: string; steps: { title: string; body: string }[] }) {
  return (
    <section className="card">
      <h2 className="text-lg leading-snug font-bold text-balance">{title}</h2>
      <ol className="mt-3 space-y-4">
        {steps.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <span aria-hidden className="plate plate-sm num flex size-8 shrink-0 items-center justify-center text-sm">
              {i + 1}
            </span>
            <div>
              <h3 className="leading-snug font-semibold">{step.title}</h3>
              <p className="mt-0.5 text-[0.9375rem] text-soft">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default async function HowItWorksPage() {
  const { profile } = await getViewer();
  const { t, titlePlate } = await getI18n();
  const how = t.how;

  return (
    <>
      <Plaque text={titlePlate("howItWorks")} sub={how.intro} />

      <div className="mt-6 space-y-6">
        <section>
          <h2 className="text-lg font-bold">{how.rolesTitle}</h2>
          <p className="text-[0.9375rem] text-soft">{how.rolesNote}</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {ROLES.map((role) => (
              <li key={role} className="card flex gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-enamel-tint text-enamel-deep">
                  <Icon name={ROLE_ICON[role]} size={22} />
                </span>
                <div>
                  <h3 className="font-semibold">{t.roles[role]}</h3>
                  <p className="mt-0.5 text-sm text-soft">{t.roleBlurbs[role]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <Steps title={how.employerTitle} steps={how.employerSteps} />
          <Steps title={how.workerTitle} steps={how.workerSteps} />
        </div>

        <section>
          <h2 className="text-lg font-bold">{how.trustTitle}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3">
            {how.trust.map((point) => (
              <li key={point.title} className="card">
                <h3 className="font-semibold">{point.title}</h3>
                <p className="mt-1 text-sm text-soft">{point.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2 className="text-lg font-bold">{how.plansTitle}</h2>
          <p className="mt-1 max-w-[65ch] text-[0.9375rem] text-soft">{how.plans}</p>
          <Link href="/pricing" className="link mt-2 inline-block">{how.seePlans}</Link>
        </section>

        {!profile && (
          <section className="card">
            <h2 className="text-lg font-bold">{how.cta}</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              <Link href="/signup?role=employer" className="btn">{t.home.needJob}</Link>
              <Link href="/signup?role=worker" className="btn-ghost">{t.home.offer}</Link>
              <Link href="/signup?role=volunteer" className="btn-ghost">{t.home.volunteer}</Link>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
