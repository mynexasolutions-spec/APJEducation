import { GuardLink } from "@/components/admin/AdminUI";
import SearchButton from "@/components/admin/SearchButton";
import { quiet, tile } from "@/components/admin/ui";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <section className="admin-glow appear grid min-h-[60dvh] place-items-center rounded-3xl px-6 py-14 text-center ring-1 ring-inset ring-line">
      <div>
        <span className={`${tile} mx-auto h-16 w-16 !rounded-2xl`}><Icon name="search" className="h-8 w-8" /></span>
        <h1 className="mt-5 text-3xl font-extrabold text-navy sm:text-4xl">This page does not exist</h1>
        <p className="mt-2 text-lg text-muted">The entry may have been deleted, or the link is wrong.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><SearchButton /><GuardLink href="/admin" className={`${quiet} min-h-12 px-5 text-lg`}><Icon name="grid" /> Go to the dashboard</GuardLink></div>
      </div>
    </section>
  );
}
