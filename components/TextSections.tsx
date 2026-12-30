import { longDate } from "@/lib/dates";

const toId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Headings and paragraphs for policy pages, with a list of contents beside them. */
export default function TextSections({ sections, updated }: { sections: { heading: string; text: string }[]; updated: string }) {
  return (
    <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
      <div className="enter grid overflow-clip rounded-2xl border border-line bg-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] lg:grid-cols-[19rem_1fr]">
        <div className="bg-navy-deep p-6 text-white sm:p-8">
          <nav aria-label="On this page" className="lg:sticky lg:top-36">
            <h2 className="text-xl font-bold text-[#f3cf74]">On this page</h2>
            <ul className="mt-3 divide-y divide-white/15">
              {sections.map(({ heading }) => (
                <li key={heading}><a href={`#${toId(heading)}`} className="flex min-h-11 items-center py-1.5 font-semibold underline-offset-4 hover:underline">{heading}</a></li>
              ))}
            </ul>
            <p className="mt-4 text-[#b9cde0]">Last updated on {longDate(updated)}</p>
          </nav>
        </div>
        <div className="divide-y divide-line px-6 sm:px-10 lg:px-12">
          {sections.map(({ heading, text }) => (
            <section key={heading} id={toId(heading)} className="py-8 sm:py-9">
              <h2 className="text-2xl font-extrabold leading-tight text-navy">{heading}</h2>
              {text.split(/\n\s*\n/).map((p) => <p key={p} className="mt-2.5 max-w-3xl text-lg">{p}</p>)}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
