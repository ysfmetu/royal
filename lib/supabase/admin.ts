import "server-only";

import { createClient } from "@supabase/supabase-js";

/**
 * Admin-level Supabase client using the service role key.
 * This client bypasses Row Level Security.
 *
 * ONLY use for:
 * - Controlled migrations
 * - Secure server-side admin operations
 * - Initial content seeding
 *
 * For normal admin form operations, prefer the session-based
 * server client with RLS.
 */
export function createAdminClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. " +
        "Admin client requires both environment variables."
    );
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
