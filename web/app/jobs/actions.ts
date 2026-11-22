"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireViewer, withMessage } from "@/lib/auth";
import { getI18n } from "@/lib/i18n";

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

export async function createJob(formData: FormData) {
  const { supabase, userId } = await requireViewer();
  const { t, dbError } = await getI18n();
  const isVolunteer = formData.get("is_volunteer") === "on";
  const budgetRaw = str(formData, "budget");
  const budget = isVolunteer || budgetRaw === "" ? null : Number(budgetRaw);
  const category = str(formData, "category");

  if (!category) redirect(withMessage("/jobs/new", "error", t.msg.chooseCategory));
  if (budget !== null && (!Number.isFinite(budget) || budget < 0)) {
    redirect(withMessage("/jobs/new", "error", t.msg.budgetInvalid));
  }

  const { data, error } = await supabase
    .from("jobs")
    .insert({
      employer_id: userId,
      title: str(formData, "title"),
      description: str(formData, "description"),
      category,
      city: str(formData, "city"),
      budget,
      is_volunteer: isVolunteer,
    })
    .select("id")
    .single();
  if (error) redirect(withMessage("/jobs/new", "error", dbError(error)));
  revalidatePath("/");
  redirect(withMessage(`/jobs/${data.id}`, "notice", t.msg.jobLive));
}

export async function setJobStatus(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const id = str(formData, "job_id");
  const status = str(formData, "status");
  // The database checks ownership and which changes are allowed.
  const { error } = await supabase.rpc("set_job_status", { p_job: id, p_status: status });
  if (error) redirect(withMessage(`/jobs/${id}`, "error", dbError(error)));
  const message = status === "done" ? t.msg.jobDone : status === "cancelled" ? t.msg.jobCancelled : t.msg.jobReopened;
  redirect(withMessage(`/jobs/${id}`, "notice", message));
}

export async function deleteJob(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const id = str(formData, "job_id");
  const { error } = await supabase.from("jobs").delete().eq("id", id);
  if (error) redirect(withMessage(`/jobs/${id}`, "error", dbError(error)));
  redirect(withMessage("/dashboard", "notice", t.msg.jobDeleted));
}

export async function applyToJob(formData: FormData) {
  const { supabase, userId } = await requireViewer();
  const { t, dbError } = await getI18n();
  const id = str(formData, "job_id");
  const { error } = await supabase
    .from("applications")
    .insert({ job_id: id, applicant_id: userId, message: str(formData, "message") });
  if (error) redirect(withMessage(`/jobs/${id}`, "error", dbError(error)));
  redirect(withMessage(`/jobs/${id}`, "notice", t.msg.applied));
}

export async function withdrawApplication(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const back = str(formData, "back") === "dashboard" ? "/dashboard" : `/jobs/${str(formData, "job_id")}`;
  const { error } = await supabase.rpc("withdraw_application", { p_application: str(formData, "application_id") });
  if (error) redirect(withMessage(back, "error", dbError(error)));
  redirect(withMessage(back, "notice", t.msg.withdrawn));
}

export async function submitReview(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const jobId = str(formData, "job_id");
  const { error } = await supabase.rpc("submit_review", {
    p_job: jobId,
    p_reviewee: str(formData, "reviewee_id"),
    p_rating: Number(str(formData, "rating")),
    p_comment: str(formData, "comment"),
  });
  if (error) redirect(withMessage(`/jobs/${jobId}`, "error", dbError(error)));
  redirect(withMessage(`/jobs/${jobId}`, "notice", t.msg.reviewPublished));
}

export async function decideApplication(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const jobId = str(formData, "job_id");
  const accept = str(formData, "decision") === "accept";
  const { error } = await supabase.rpc("decide_application", {
    p_application: str(formData, "application_id"),
    p_accept: accept,
  });
  if (error) redirect(withMessage(`/jobs/${jobId}`, "error", dbError(error)));
  redirect(withMessage(`/jobs/${jobId}`, "notice", accept ? t.msg.accepted : t.msg.declined));
}
