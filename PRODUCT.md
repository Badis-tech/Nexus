# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in Tunisia, mostly on mobile phones, often on the go.

- **Employers:** households and small businesses that need a local job done (plumbing, painting, gardening, cleaning) or want to organise a community job such as a street clean-up.
- **Workers:** tradespeople and people offering a service who want paid jobs near them.
- **Volunteers:** people who want to help on community jobs for free.

## Product Purpose

FIL HOUMA is a marketplace for local services. Employers post jobs, workers and volunteers ask to take them, the employer accepts someone, the job gets done, and both sides review each other. Success is a job finished between two people who can trust each other before they meet.

## Positioning

Every user carries a public card with a 0 to 100 score computed by the database from reviews, reliability (finishing versus dropping out or cancelling late), responsiveness and profile completeness. Phone numbers stay private until an employer accepts a request; then both sides see each other's number. Paid work and volunteer community work live in the same place.

## Operating Context

- Account type (employer, worker, volunteer) is chosen at sign-up and fixed.
- Employers land on the worker list; workers and volunteers land on the open-jobs feed.
- Job lifecycle: open, assigned, done, cancelled. Requests: pending, accepted, declined, withdrawn, dropped.
- Contact happens by phone, outside the app, after acceptance.

## Capabilities and Constraints

- Next.js 16 app in `web/`, Tailwind 4, Supabase for auth and data. All rules are enforced in the database; the app holds only the publishable key.
- Plans: employer Free (3 posts a month) or Pro (30 TND a month); worker Free (5 applications a month) or Pro (10 TND a month); volunteers always free.
- Payments are in test mode: upgrading switches the plan and no money moves. The interface must keep saying so.
- No avatars yet; cards show initials.
- Currency is TND.
- Languages: English, French and Arabic (right to left), switched from the header. Text lives in `web/lib/i18n`. The owner asked for translation without naming languages; French and Arabic were the builder's choice, and the owner has not yet reviewed their wording.

## Brand Commitments

- Name: **FIL HOUMA** (set in `web/lib/site.ts`). Site icon: a map pin holding a small door, on the enamel plate (`web/app/icon.svg`, phone home-screen version in `web/app/apple-icon.tsx`). Light and dark themes follow the system unless the reader picks one in the header.

## Evidence on Hand

- Live deployment: https://nexus-olive-three-18.vercel.app
- No real customers, testimonials, usage numbers or photography. Do not invent any.

## Product Principles

1. Trust before contact: show who someone is (score, reviews, jobs done) before a phone number changes hands.
2. Phone first: every task must be comfortable one-handed on a small screen.
3. Say what is true: test-mode payments, plan limits and empty states are stated plainly.
4. Paid and volunteer work are equals, told apart at a glance.
