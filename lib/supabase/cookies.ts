import type { CookieOptions } from "@supabase/ssr";

/** Login cookies cannot be read by scripts on the page. */
export const cookieOptions: CookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" };
