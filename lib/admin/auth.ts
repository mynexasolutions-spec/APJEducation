import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sessionClient } from "@/lib/supabase/server";

/** The signed-in admin, or null. Asks Supabase each time, so a removed admin loses access at once. */
export const getAdmin = cache(async () => {
  const db = await sessionClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data: isAdmin } = await db.rpc("is_admin");
  return isAdmin === true ? { db, id: user.id, email: user.email ?? "" } : null;
});

/** First line of every dashboard page and action. */
export async function requireAdmin() {
  return (await getAdmin()) ?? redirect("/admin/login");
}
