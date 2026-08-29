import { User } from "@supabase/supabase-js";

export interface AdminSession {
  user: User;
  isAdmin: boolean;
}
