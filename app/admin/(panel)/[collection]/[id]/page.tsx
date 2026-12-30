import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Editor from "@/components/admin/Editor";
import { requireAdmin } from "@/lib/admin/auth";
import { collectionByKey, type Field } from "@/lib/admin/config";
import { todayIST } from "@/lib/dates";
import { readAll } from "@/lib/supabase/read-all";

type Props = { params: Promise<{ collection: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { collection, id } = await params;
  const c = collectionByKey(collection);
  return { title: c ? `${id === "new" ? "Add" : "Edit"} ${c.singular}` : "Not found" };
}

const empty = (f: Field) => (f.initial === "today" ? todayIST() : (f.initial ?? (f.type === "list" || f.type === "strings" ? [] : f.type === "toggle" ? false : "")));

export default async function ItemPage({ params }: Props) {
  const { db } = await requireAdmin();
  const { collection, id } = await params;
  const c = collectionByKey(collection);
  if (!c || !/^(new|[0-9a-f-]{36})$/.test(id)) notFound();

  let row: Record<string, unknown> | null = null;
  if (id !== "new") {
    const { data, error } = await db.from(c.table).select("*").eq("id", id).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) notFound();
    row = data;
  }
  const [exams, topics] = await Promise.all([readAll(db, "exams", "sort"), readAll(db, "faq_topics", "sort")]);
  const values = Object.fromEntries(c.fields.map((f) => [f.name, row ? (row[f.name] ?? "") : empty(f)]));

  return (
    <Editor
      key={id}
      target={{ collection: c.key, id: row ? id : null, singular: c.singular }}
      title={row ? c.name(row, String(exams.find((e) => e.slug === row.exam)?.short ?? "")) : `Add ${c.singular}`}
      back={{ href: `/admin/${c.key}`, label: c.title }}
      icon={c.icon}
      fields={c.fields}
      values={values}
      view={row?.published ? c.view?.(row) : undefined}
      choices={{ exam: exams.map((e) => ({ value: String(e.slug), label: String(e.short) })), topic: topics.map((t) => ({ value: String(t.slug), label: String(t.title) })) }}
    />
  );
}
