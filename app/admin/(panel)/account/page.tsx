import type { Metadata } from "next";
import PageTitle from "@/components/admin/PageTitle";
import PasswordForm from "@/components/admin/PasswordForm";
import { card, tile } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Password" };

export default async function AccountPage() {
  const { db, email } = await requireAdmin();
  const { data } = await db.from("admins").select("email").order("created_at");
  return (
    <>
      <PageTitle title="Password" text={`Signed in as ${email}`} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,34rem)_minmax(0,24rem)]">
        <PasswordForm email={email} />
        <section className={`${card} p-5 sm:p-7`}>
          <h2 className="text-xl font-bold text-navy">Who can log in</h2>
          <ul className="mt-3 space-y-3">
            {(data ?? []).map((a) => <li key={a.email} className="flex items-center gap-3"><span aria-hidden="true" className={`${tile} h-10 w-10 !rounded-full font-bold uppercase`}>{a.email[0]}</span><span className="min-w-0 break-words font-semibold">{a.email}</span></li>)}
          </ul>
          <p className="mt-4 text-muted">New logins are added by the developer, so nobody can add one from the website.</p>
        </section>
      </div>
    </>
  );
}
