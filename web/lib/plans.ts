import type { Plan, Role } from "./site";

// Prices and limits are enforced in the database (change_plan_test and the
// jobs/applications triggers). If you change a number here, change it there.
// Plan names and feature lists are text: they live in lib/i18n.
export interface PlanInfo {
  id: Plan;
  price: number; // per month, in CURRENCY
}

export const MONTHLY_LIMIT: Record<Role, number | null> = {
  employer: 3, // job posts per month on Free
  worker: 5, // applications per month on Free
  volunteer: null,
};

export const PLANS: Record<Role, PlanInfo[]> = {
  employer: [
    { id: "free", price: 0 },
    { id: "pro", price: 30 },
  ],
  worker: [
    { id: "free", price: 0 },
    { id: "pro", price: 10 },
  ],
  volunteer: [{ id: "free", price: 0 }],
};
