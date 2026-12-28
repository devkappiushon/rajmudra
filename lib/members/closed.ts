import "server-only";
import type { User } from "@supabase/supabase-js";
import { createAdminClient } from "@/lib/supabase/server";

// New accounts are closed (28 Dec 2026): our community lives on Meeticulous.
// Existing members can still log in. Google sign-in creates an account for
// anyone new, so an account made seconds ago is removed again straight away.
// Also switch off "Allow new users to sign up" in Supabase, which is the real lock.
const JUST_MADE_MS = 2 * 60 * 1000;

export function isNewAccount(user: Pick<User, "created_at">, now = Date.now()) {
  return now - new Date(user.created_at).getTime() < JUST_MADE_MS;
}

/** True when this sign-in had just created an account, which is now deleted. */
export async function turnAwayNewAccount(user: User | null | undefined): Promise<boolean> {
  if (!user || !isNewAccount(user)) return false;
  const { error } = await createAdminClient().auth.admin.deleteUser(user.id);
  if (error) console.error("Removing a new account failed:", error.message);
  return true;
}
