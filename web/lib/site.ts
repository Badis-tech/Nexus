// Product name: change it here and it changes everywhere.
export const SITE_NAME = "FIL HOUMA";
// The name as written on the Arabic line of the logo plate.
export const SITE_NAME_AR = "في الحومة";

// Base URL for building absolute redirect/callback URLs (e.g. OAuth).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export type Role = "worker" | "employer" | "volunteer";
export type Plan = "free" | "pro";

export const ROLES: Role[] = ["employer", "worker", "volunteer"];

export interface Profile {
  id: string;
  role: Role;
  full_name: string;
  city: string;
  bio: string;
  skills: string[];
  plan: Plan;
  created_at: string;
}

// Read model kept by the database (public.user_stats). Never computed in the app.
export interface Stats {
  score: number;
  rating_avg: number | null;
  rating_count: number;
  jobs_completed: number;
}
export const STATS_COLUMNS = "score, rating_avg, rating_count, jobs_completed";
export const CARD_COLUMNS = `id, full_name, role, city, created_at, stats:user_stats(${STATS_COLUMNS})`;

export interface CardUser {
  id: string;
  full_name: string;
  role: Role;
  city: string;
  created_at: string;
  stats: Stats | null;
}

// Everything except the full-text `search` column.
export const JOB_COLUMNS =
  "id, employer_id, title, description, category, city, budget, is_volunteer, status, created_at";

// The poster's name and score, shown on each row of the job feed.
export const JOB_POSTER = "employer:profiles!jobs_employer_id_fkey(id, full_name, stats:user_stats(score, jobs_completed))";

export interface Job {
  id: string;
  employer_id: string;
  title: string;
  description: string;
  category: string;
  city: string;
  budget: number | null;
  is_volunteer: boolean;
  status: "open" | "assigned" | "done" | "cancelled";
  created_at: string;
  employer?: { id: string; full_name: string; stats: { score: number; jobs_completed: number } | null } | null;
}

export const CURRENCY = "TND";
