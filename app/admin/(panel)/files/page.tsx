import type { Metadata } from "next";
import FileLibrary from "@/components/admin/FileLibrary";
import PageTitle from "@/components/admin/PageTitle";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Photos and PDFs" };

export default async function FilesPage() {
  await requireAdmin();
  return (
    <>
      <PageTitle title="Photos and PDFs" text="Everything you have uploaded. A file that is in use on the website cannot be deleted." />
      <FileLibrary />
    </>
  );
}
