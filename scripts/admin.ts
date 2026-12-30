// npm run admin   creates a dashboard login, or sets a new password for one that exists.
// The password is typed here, hidden, and goes only to Supabase. It is not written to any file.
import { existsSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { createClient } from "@supabase/supabase-js";

const file = path.join(import.meta.dirname, "..", ".env");
if (existsSync(file)) process.loadEnvFile(file);
const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_Secret_key: secret } = process.env;
if (!url || !secret) throw new Error("NEXT_PUBLIC_SUPABASE_URL or SUPABASE_Secret_key is missing in .env");
if (!process.stdin.isTTY) throw new Error("Run this in a terminal, so the password can be typed.");

let hidden = false;
const output = new Writable({ write(chunk, _, done) { if (!hidden) process.stdout.write(chunk); done(); } });
const terminal = createInterface({ input: process.stdin, output, terminal: true });
const askHidden = async (question: string) => {
  process.stdout.write(question);
  hidden = true;
  const answer = await terminal.question("");
  hidden = false;
  process.stdout.write("\n");
  return answer;
};

try {
  const email = (await terminal.question("Admin email: ")).trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("That is not an email address.");
  const password = await askHidden("Password (at least 8 characters, not shown while typing): ");
  if (password.length < 8 || password.length > 72) throw new Error("Use 8 to 72 characters.");
  if (password !== (await askHidden("Type it again: "))) throw new Error("The two passwords are not the same.");

  const db = createClient(url, secret, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: known, error: readError } = await db.from("admins").select("user_id").eq("email", email).maybeSingle();
  if (readError) throw new Error(readError.message);
  if (known) {
    const { error } = await db.auth.admin.updateUserById(known.user_id, { password });
    if (error) throw new Error(error.message);
    console.log("New password saved.");
  } else {
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) throw new Error(error.message);
    const { error: addError } = await db.from("admins").insert({ user_id: data.user.id, email });
    if (addError) throw new Error(addError.message);
    console.log("Admin created.");
  }
  console.log("Log in at /admin/login");
} catch (e) {
  console.error("Not done:", e instanceof Error ? e.message : e);
  process.exitCode = 1;
} finally {
  terminal.close();
}
