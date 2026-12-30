import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuardLink } from "@/components/admin/AdminUI";
import ItemList from "@/components/admin/ItemList";
import PageTitle from "@/components/admin/PageTitle";
import { primary } from "@/components/admin/ui";
import Icon from "@/components/Icon";
import { requireAdmin } from "@/lib/admin/auth";
import { collectionByKey } from "@/lib/admin/config";
import { readAll } from "@/lib/supabase/read-all";

type Props = { params: Promise<{ collection: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: collectionByKey((await params).collection)?.title ?? "Not found" };
}

export default async function CollectionPage({ params }: Props) {
  const { db } = await requireAdmin();
  const c = collectionByKey((await params).collection);
  if (!c) notFound();
  const [rows, exams] = await Promise.all([readAll(db, c.table, c.order), readAll(db, "exams", "sort")]);
  const examName = new Map(exams.map((e) => [e.slug, String(e.short)]));
  const items = rows.map((r) => {
    const exam = examName.get(r.exam) ?? "";
    return {
      id: String(r.id), name: c.name(r, exam), details: c.details(r, exam).filter(Boolean).join(" · "), exam: String(r.exam ?? ""),
      published: r.published === true, view: r.published ? c.view?.(r) : undefined, photo: c.photo ? String(r[c.photo]) : undefined,
    };
  });
  return (
    <>
      <PageTitle title={c.title} text={c.intro}>
        <GuardLink href={`/admin/${c.key}/new`} className={primary}><Icon name="plus" /> Add {c.singular}</GuardLink>
      </PageTitle>
      <ItemList collection={c.key} singular={c.singular} icon={c.icon} items={items} exams={c.hasExam ? exams.map((e) => ({ value: String(e.slug), label: String(e.short) })) : []} />
    </>
  );
}
