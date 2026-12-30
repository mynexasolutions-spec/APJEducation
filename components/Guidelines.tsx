import { getContent } from "@/lib/content";

export default async function Guidelines() {
  const c = await getContent("guidelines");
  return (
    <section className="bg-navy text-white">
      <div className="wrap py-14">
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
          {c.title}
          <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">{c.titleHi}</span>
        </h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
          {[{ lang: "en", items: c.english }, { lang: "hi", items: c.hindi }].map((col) => (
            <ul key={col.lang} lang={col.lang} className="list-disc space-y-2.5 pl-5 text-lg marker:text-gold">
              {col.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
