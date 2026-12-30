import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";
import { cookieOptions } from "./cookies";

/** Acts as the signed-in user, so the database's access rules decide what is allowed. */
export async function sessionClient() {
  const store = await cookies();
  return createServerClient(env.supabaseUrl, env.supabaseKey, {
    cookieOptions,
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        // Pages cannot set cookies. proxy.ts has already renewed the login by then.
        try { for (const { name, value, options } of list) store.set(name, value, options); } catch {}
      },
    },
  });
}

/** Skips the access rules. Only for the contact form and the attempt counter, which visitors may not touch directly. */
export const serviceClient = () => createClient(env.supabaseUrl, env.supabaseSecret, { auth: { persistSession: false, autoRefreshToken: false } });
