import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { env } from "./env";
import { serviceClient } from "./supabase/server";

/** A code for the visitor's connection. The IP address itself is never stored. */
export async function visitorKey() {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", env.supabaseSecret).update(ip).digest("base64url").slice(0, 22);
}

/** Counts one attempt. False when there were too many, and also when counting fails, so the limit cannot be skipped. */
export async function allow(key: string, max: number, seconds: number) {
  const { data, error } = await serviceClient().rpc("hit_limit", { p_key: key, p_max: max, p_seconds: seconds });
  if (error) console.error("Attempt counter failed:", error.message);
  return data === true;
}
