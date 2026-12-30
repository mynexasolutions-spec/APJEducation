import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Editor from "@/components/admin/Editor";
import { requireAdmin } from "@/lib/admin/auth";
import { pageByKey } from "@/lib/admin/config";
import { contentDefaults } from "@/lib/content-defaults";

type Props = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: pageByKey((await params).key)?.title ?? "Not found" };
}

export default async function EditPage({ params }: Props) {
  const { db } = await requireAdmin();
  const page = pageByKey((await params).key);
  if (!page) notFound();
  const { data, error } = await db.from("site_content").select("value").eq("key", page.key).maybeSingle();
  if (error) throw new Error(error.message);
  const saved: Record<string, unknown> = { ...contentDefaults[page.key], ...data?.value };
  return (
    <Editor
      key={page.key} target={{ page: page.key }} title={page.title} text={page.text} back={{ href: "/admin/pages", label: "Page text and photos" }} icon={page.icon}
      fields={page.fields} values={Object.fromEntries(page.fields.map((f) => [f.name, saved[f.name]]))} view={page.view} choices={{}}
    />
  );
}
