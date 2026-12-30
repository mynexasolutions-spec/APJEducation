import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { getAdmin } from "@/lib/admin/auth";
import { getSite } from "@/lib/content";

export const metadata: Metadata = { title: "Log in" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  const site = await getSite();
  return (
    <main className="admin-glow grid min-h-dvh place-items-center px-4 py-10">
      <div className="appear w-full max-w-md rounded-3xl bg-white px-6 py-9 text-center shadow-[0_50px_90px_-45px_rgb(15_41_71/0.7)] ring-1 ring-inset ring-line sm:px-9">
        <Image src={site.logo} alt={site.name} width={96} height={96} priority className="mx-auto h-24 w-24 rounded-full object-contain" />
        <h1 className="mt-5 text-3xl font-extrabold text-navy">Welcome back</h1>
        <p className="mt-1 text-lg text-muted">Log in to change the {site.name} website.</p>
        <LoginForm />
        <p className="mt-6"><Link prefetch={false} href="/" className="textlink">Back to the website</Link></p>
      </div>
    </main>
  );
}
