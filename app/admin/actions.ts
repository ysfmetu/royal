"use server";

import { createClient } from "@/lib/supabase/server";
import { isCurrentUserAdmin } from "@/lib/auth/admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export interface ActionResponse {
  error?: string;
  success?: boolean;
}

/**
 * Server Action to handle admin login.
 * Validates credentials, checks admin role via RLS-enforced queries,
 * and handles redirects securely without leaking user database details.
 */
export async function loginAction(
  prevState: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const emailInput = formData.get("email")?.toString() || "";
  const passwordInput = formData.get("password")?.toString() || "";

  const email = emailInput.trim().toLowerCase();
  const password = passwordInput;

  const GENERAL_ERROR = "Giriş bilgileri geçersiz veya bu hesap yönetici yetkisine sahip değil.";

  if (!email || !password) {
    return { error: GENERAL_ERROR };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: GENERAL_ERROR };
  }

  if (password.length < 6) {
    return { error: GENERAL_ERROR };
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return { error: "Sistem yapılandırma hatası. Supabase bağlantısı aktif değil." };
  }

  let user = null;
  try {
    const supabase = await createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError || !data.user) {
      return { error: GENERAL_ERROR };
    }

    user = data.user;

    const isAdmin = await isCurrentUserAdmin(user.id);
    if (!isAdmin) {
      await supabase.auth.signOut();
      return { error: GENERAL_ERROR };
    }
  } catch {
    return { error: GENERAL_ERROR };
  }

  revalidatePath("/admin", "layout");
  redirect("/admin");
}

/**
 * Server Action to handle admin sign out.
 * Clears local sessions, invalidates caches, and redirects to /admin/giris.
 */
export async function logoutAction() {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    try {
      const supabase = await createClient();
      await supabase.auth.signOut();
    } catch {
      // Ignore fallback sign out errors
    }
  }

  revalidatePath("/admin", "layout");
  redirect("/admin/giris");
}
