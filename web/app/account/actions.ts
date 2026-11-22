"use server";

import { redirect } from "next/navigation";
import { requireViewer, withMessage } from "@/lib/auth";
import { getCategories } from "@/lib/categories";
import { getI18n } from "@/lib/i18n";

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

export async function updateProfile(formData: FormData) {
  const { supabase, userId } = await requireViewer();
  const { t, dbError } = await getI18n();
  const categories = await getCategories();
  const skills = formData.getAll("skills").map(String).filter((s) => categories.includes(s));
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: str(formData, "full_name"),
      city: str(formData, "city"),
      bio: str(formData, "bio"),
      skills,
    })
    .eq("id", userId);
  if (error) redirect(withMessage("/account", "error", dbError(error)));
  const contact = await supabase
    .from("private_contacts")
    .update({ phone: str(formData, "phone") })
    .eq("user_id", userId);
  if (contact.error) redirect(withMessage("/account", "error", dbError(contact.error)));
  redirect(withMessage("/account", "notice", t.msg.profileSaved));
}

export async function changePassword(formData: FormData) {
  const { supabase, email } = await requireViewer();
  const { t } = await getI18n();
  const current = String(formData.get("current") ?? "");
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) {
    redirect(withMessage("/account", "error", t.msg.password8));
  }
  // Ask for the current password again, so an unattended open session cannot
  // be used to take over the account.
  const check = await supabase.auth.signInWithPassword({ email: email ?? "", password: current });
  if (check.error) redirect(withMessage("/account", "error", t.msg.passwordWrong));
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(withMessage("/account", "error", error.message));
  redirect(withMessage("/account", "notice", t.msg.passwordChanged));
}

// TEST MODE: no money moves. Swap this for a real checkout + webhook later.
export async function changePlan(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  const plan = str(formData, "plan");
  const { error } = await supabase.rpc("change_plan_test", { p_plan: plan });
  if (error) redirect(withMessage("/pricing", "error", dbError(error)));
  redirect(withMessage("/account", "notice", plan === "pro" ? t.msg.planPro : t.msg.planFree));
}

export async function deleteAccount(formData: FormData) {
  const { supabase } = await requireViewer();
  const { t, dbError } = await getI18n();
  if (str(formData, "confirm") !== "DELETE") {
    redirect(withMessage("/account", "error", t.msg.typeDelete));
  }
  const { error } = await supabase.rpc("delete_my_account");
  if (error) redirect(withMessage("/account", "error", dbError(error)));
  await supabase.auth.signOut();
  redirect(withMessage("/", "notice", t.msg.accountDeleted));
}
