import AdminUI from "@/components/admin/AdminUI";
import Shell from "@/components/admin/Shell";
import { requireAdmin } from "@/lib/admin/auth";
import { collections } from "@/lib/admin/config";
import { getSite } from "@/lib/content";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { db, email } = await requireAdmin();
  const fresh = (table: string) => db.from(table).select("id", { count: "exact", head: true }).eq("status", "new");
  const [site, messages, applications] = await Promise.all([getSite(), fresh("contact_messages"), fresh("vacancy_applications")]);
  return (
    <AdminUI>
      <Shell
        site={{ name: site.name, logo: site.logo }}
        email={email}
        groups={[
          { links: [{ href: "/admin", label: "Dashboard", icon: "grid" }, { href: "/admin/messages", label: "Messages", icon: "mail", badge: messages.count ?? 0 }, { href: "/admin/applications", label: "Applications", icon: "people", badge: applications.count ?? 0 }] },
          { title: "Content", links: collections.map((c) => ({ href: `/admin/${c.key}`, label: c.title, icon: c.icon })) },
          { title: "Website", links: [{ href: "/admin/pages", label: "Page text and photos", icon: "edit" }, { href: "/admin/pages/site", label: "Website details", icon: "gear" }, { href: "/admin/files", label: "Photos and PDFs", icon: "image" }] },
        ]}
      >
        {children}
      </Shell>
    </AdminUI>
  );
}
