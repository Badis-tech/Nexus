# service-platform logs

## 2026-12-09: Phase 1 roadmap items — per-job SEO/OG images, job photos

Picked up from the upgrade roadmap written on 2026-11-27. Scope was the two Phase 1 items the owner chose to start with; domain name, payment provider and neighbourhood seeding are still open decisions.

| Command | Purpose |
|---|---|
| `gh repo clone`, `git log`, read `DATABASE.md`/`PRODUCT.md`/`service-platform-logs.md`/`AGENTS.md` | Catch up on a repo with no local clone on this machine |
| Supabase: `list_tables`, `list_migrations`, `execute_sql` on `pg_policies` and `pg_proc` | Found the backend for job photos (`job_photos` table, `job-photos` public bucket, `private.can_add_job_photo`, storage policies) already existed from a 2026-12-06 session, unused by the app; also found an unrelated `qrator` schema sharing this same Supabase project |
| `cat > app/jobs/[id]/opengraph-image.tsx`, edits to `app/jobs/[id]/page.tsx`, `lib/site.ts`, `app/layout.tsx`, `.env.example` | Dynamic per-job `generateMetadata` (title, description, Open Graph) and a branded per-job OG image; `NEXT_PUBLIC_SITE_URL` (falls back to `VERCEL_URL`) for `metadataBase` |
| `cat > components/job-photos.tsx`, edits to `app/jobs/actions.ts`, `app/jobs/[id]/page.tsx`, `components/icons.tsx`, `lib/i18n/*.ts` | Upload (server action, native form) and display for "brief" photos (employer, while open/assigned) and "done" photos (employer or the accepted applicant, while assigned/done), gated to match `can_add_job_photo` exactly |
| `npx tsc --noEmit`, `npx eslint .`, `npx next build` | Type check, lint, production build: all clean |
| `npx next start` + `curl` against a real open job | Confirmed per-job `<title>`, meta description and Open Graph tags, and rendered the OG image (viewed it: title, category · city, budget badge on the brand plate) |
| Supabase: rolled-back transaction setting `request.jwt.claims` to the jobs' employer, calling `can_add_job_photo` for open/assigned/done jobs and both kinds | Confirmed the page's upload-gating logic (`canUploadBrief`, `canUploadDone`) matches the database function exactly, without needing a live login |
| `curl` an unauthenticated upload to the exact storage path the app would use | Got back `403 new row violates row-level security policy`, confirming the path convention lines up with the storage policy |
| Attempted: reset a demo account's password to test the upload form through a real browser session | Blocked by this environment's permission classifier (treats any `auth.users` password write as account takeover, correctly so); not attempted further. Full authenticated UI testing (actually choosing a file and submitting the form) is still outstanding — do it next with real login credentials |

## 2026-11-16: first version built

Commands run and what each was for:

| Command | Purpose |
|---|---|
| `cat` / `find` / `git log` / `git status` in work.jobs (read-only) | See what the connected folder holds and copy its Next.js + Supabase conventions; nothing in work.jobs was changed |
| Supabase: create project `service-platform` (eu-west-3, org slurp) | New database and auth for this app |
| Supabase: apply migration `init_service_platform` | Tables, row level security, plan limits, RPC functions |
| Supabase: get project URL and publishable key | Fill `web/.env.local` |
| `mkdir`, `cp` of config files from work.jobs/web, `cat > file` for each source file | Create `service-platform/web` |
| `npm install` (in a scratch copy outside this folder) | Install dependencies to check the build; produced `package-lock.json` |
| `npx tsc --noEmit`, `npx eslint .` | Type check and lint: both clean |
| `npx next build` | Production build. First run failed fetching the Geist Google font, so the font was replaced with the system font; second run passed |
| `npx next start` + `curl` on each route | Routes answer; signed-out visits to /dashboard, /account, /jobs/new redirect to /login |
| `curl` / web fetch of `/rest/v1/jobs` | Confirm the Supabase API answers with the publishable key |
| Supabase: SQL test in a rolled-back transaction | Checked role rules, plan limits, phone privacy, plan change, account deletion |
| Supabase: security advisors | 3 warnings, all for the intentional RPC functions |

## 2026-11-16: database v2 (reviews, stats, score, password recovery)

| Command | Purpose |
|---|---|
| Supabase: SQL count of users, jobs, requests, extensions | Check for existing data before changing the schema (1 user, no jobs) |
| Supabase: apply migration `reviews_stats_scoring_lifecycle` | Categories table, job lifecycle, reviews, `user_stats` + score, search indexes, audit log, locking, new functions |
| Supabase: SQL test in a rolled-back transaction (run twice) | First run caught a broken profile trigger; second run passed every rule and score check |
| Supabase: apply migration `fix_stats_on_profile_trigger` | Fix for that trigger (saving a profile would have failed) |
| `python3` edits and `cat > file` in `web/` | User card, `/users/[id]`, reviews on the job page, forgot/reset password, email and password change, search and paging on the job list |
| `npx tsc --noEmit`, `npx eslint .`, `npx next build` (scratch copy) | Type check, lint, production build: all clean |
| Web fetch of `/rest/v1/profiles`, `/reviews`, `/jobs` | Confirm the card, review and search queries work through the live API |
| Supabase: security advisors | 6 warnings for the intentional functions, 1 for leaked-password protection being off |
| `cat > DESIGN.md`, README edits | Write the design down |

## 2026-11-16: repo and Vercel (blocked on push access)

| Command | Purpose |
|---|---|
| Add repo `Badis-tech/Nexus` to the session with push access | Refused: Claude has no push access to that repo |
| `ls -a`, `git remote -v`, `git ls-remote`, `git config --list` | Check the folder is not yet a git repo and whether this shell has GitHub credentials (it has none) |
| Vercel: list teams | Find the team to deploy under (badis' projects) |

## 2026-11-16: deployed to Vercel

Live at https://nexus-olive-three-18.vercel.app (Vercel project `nexus`, team badis' projects, repo Badis-tech/Nexus, root directory `web`).

| Command | Purpose |
|---|---|
| Vercel: create git project `nexus` linked to Badis-tech/Nexus, root `web` | Every push to `main` deploys |
| Vercel: add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Point the deployed app at the Supabase project |
| Vercel: create production deployment from `main` (first try refused for missing project settings, second passed) | Build and publish commit efc4ba1 |
| Vercel: get deployment, get project | Confirm the build is ready and read the domains |
| Web fetch of the live home page | Confirm it is public and reads from the database |

## 2026-11-16: test pass

| Command | Purpose |
|---|---|
| Supabase: SQL scenario in a rolled-back transaction (2 employers, 3 workers, 2 volunteers) | Plans and limits, applying, accepting, declining, withdrawing, volunteer jobs, done, reviews, late cancel, phone privacy, cross-account access, account deletion. All 30+ checks passed; nothing was left in the database |
| Built-in browser: 11 pages on the live site, signed out | Home, search, pricing, sign-up role preselect, login, reset page, 404, private pages redirect to login, bad email-link code shows a clear error |
| `python3` edit + `cat > app/resend-confirmation/page.tsx` | New "resend confirmation email" page and action; login now sends unconfirmed users there |
| `npx tsc --noEmit`, `npx eslint .`, `npx next build` (scratch copy) | Type check, lint, build: clean |
| Supabase: SQL count of users / confirmed / emails sent | Confirm email confirmation is switched on and has worked once |

## 2026-11-16: login / sign-up problem

| Command | Purpose |
|---|---|
| Supabase: auth logs for the evening, and account state (no email addresses read) | Find why login and sign-up fail: wrong password on a confirmed account, repeat sign-ups that send nothing, hourly email limit reached |
| `python3` edit of `web/app/auth/actions.ts` | Clear messages for the email limit and for signing up with an email that already has an account; forgot-password no longer claims success when the email was not sent |
| `npx tsc --noEmit`, `npx eslint .`, `npx next build` (scratch copy) | Type check, lint, build: clean |

## 2026-11-16: demo data

| Command | Purpose |
|---|---|
| `npm i bcryptjs` (scratch copy), `node` to generate a random password and its hash | Demo password, written only to `DEMO-ACCOUNTS.local.md`; the database gets the hash |
| `cat > DEMO-ACCOUNTS.local.md`, add `*.local.md` to `.gitignore` | Record the demo logins locally and keep them out of git |
| Supabase: SQL to create 7 demo accounts, 9 jobs, requests, decisions and 11 reviews | Populate the platform through the same functions real users go through, so stats and scores are real |
| Built-in browser: live home page, search, one job page, one user card | Confirm the demo data shows correctly on the deployed site |

## 2026-11-16: employers see workers, workers see jobs

| Command | Purpose |
|---|---|
| Built-in browser: one `fetch` of the workers query against the live API | Confirm filtering by skill and city and sorting by score works before building the page |
| `cat > app/workers/page.tsx`, `python3` edits of header, home and dashboard | New "Find workers" page for employers; employers land there instead of the job list |
| `npx tsc --noEmit`, `npx eslint .`, `npx next build` (scratch copy) | Type check, lint, build: one type error caught and fixed, then clean |
