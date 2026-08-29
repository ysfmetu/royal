import "server-only";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { User } from "@supabase/supabase-js";

/**
 * Gets the currently authenticated user using session cookies.
 * Returns null if no active session exists or if env is missing.
 */
export async function getCurrentUser(): Promise<User | null> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return null;
  }
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;
    return user;
  } catch {
    return null;
  }
}

/**
 * Checks if the given user ID exists in the admin_users table.
 * Uses the user's own client session (governed by RLS).
 */
export async function isCurrentUserAdmin(userId: string): Promise<boolean> {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return false;
  }
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userId)
      .maybeSingle();

    if (error || !data) return false;
    return true;
  } catch {
    return false;
  }
}

/**
 * Protects server-side routes and actions by verifying admin status.
 * Redirects to /admin/giris if not authenticated or not an admin.
 * Signs out any non-admin authenticated users immediately.
 */
export async function requireAdmin(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/admin/giris");
  }

  const isAdmin = await isCurrentUserAdmin(user.id);
  if (!isAdmin) {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore fallback signOut errors
    }
    redirect("/admin/giris");
  }

  return user;
}
export type { User };
