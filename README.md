# FIL HOUMA

A simple marketplace for local services: plumbing, painting, gardening, cleaning, street clean-ups and similar jobs.

Three account types, chosen at sign-up:

| Account | Can do | Plans |
|---|---|---|
| Employer | Post jobs (paid or volunteer), accept or decline requests, mark jobs done | Free: 3 posts a month. Pro: unlimited, 30 TND a month |
| Worker | Apply to any open job, keep a profile with skills | Free: 5 applications a month. Pro: unlimited, 10 TND a month |
| Volunteer | Join volunteer jobs only | Always free, no limits |

Phone numbers stay private until an employer accepts a request; then both sides see each other's number.

Every user has a public card (`/users/<id>`) with a 0 to 100 score built from reviews, reliability, responsiveness and profile completeness. After a job is marked done, both sides can review each other. See [DATABASE.md](DATABASE.md) for the database design and the score formula.

## Run it

```
cd web
npm install
npm run dev
```

Open http://localhost:3000. `web/.env.local` already points at the Supabase project.

**Required:** turn off **Confirm email** in Supabase (Authentication > Sign In / Providers > Email). People sign up with a phone number and a password; behind the scenes the number becomes a login name on the reserved `phone.nexus.invalid` domain (`web/lib/phone.ts`), which can never receive mail. With confirmation on, nobody could finish signing up. There is no password reset yet.

## Where things are

- `web/app` pages: `/` job list, `/signup`, `/login` (phone number + password), `/jobs/new`, `/jobs/[id]`, `/users/[id]`, `/dashboard`, `/pricing`, `/checkout`, `/account`
- `web/lib/site.ts` product name, currency (categories are rows in the `categories` table)
- `web/lib/i18n` all interface text in English (`en.ts`), French (`fr.ts`) and Arabic (`ar.ts`). `en.ts` defines the shape; the other two must match it or the type check fails. The language is kept in a `lang` cookie, set from the switch in the header; a first visit follows the browser's language. Arabic renders right to left. Category names and database error messages are translated by their English text, so a new category or database message needs a line in each file (it shows in English until then)
- `web/app/globals.css` colours and shared component classes; `PRODUCT.md` says who the product is for
- `web/lib/plans.ts` plan names, prices, monthly limits
- Database: Supabase project `service-platform` (ref `qyfgwixhweuwuxentmze`, region eu-west-3). Tables `profiles`, `private_contacts`, `categories`, `jobs`, `applications`, `reviews`, `user_stats`, `payments`. The schema was applied as three migrations; run `supabase link --project-ref qyfgwixhweuwuxentmze` then `supabase db pull` to get it as a file in `supabase/migrations`.

## Payments are in test mode

"Upgrade to Pro" calls the database function `change_plan_test`, which switches the plan and records a payment with status `test`. No money moves. To go live, replace that function with a payment provider checkout and a webhook that sets `profiles.plan`, and remove `change_plan_test`.

Prices and limits live in two places that must agree: `web/lib/plans.ts` and the database (`change_plan_test`, `private.enforce_job_rules`, `private.enforce_application_rules`).

## Rules enforced in the database

- Only employers can post jobs; only the owner can edit, close or delete a job.
- Employers cannot apply; volunteers can only join volunteer jobs.
- Free-plan limits are checked on insert, so they hold even if someone calls the API directly.
- Users cannot change their own plan or role by writing to `profiles`.
- Account type is fixed at sign-up.
