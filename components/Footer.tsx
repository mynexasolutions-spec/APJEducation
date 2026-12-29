import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { exams } from "@/data/exams";
import { navItems } from "./nav-items";
import Icon from "./Icon";
import SampleTag from "./SampleTag";

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-gold bg-navy-deep text-[#dbe7f2]">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo-192.png" alt="" width={56} height={56} className="rounded-full bg-white" />
            <p className="font-display text-xl font-bold leading-tight text-white">
              {site.name}
              <span lang="hi" className="block text-base font-semibold">{site.nameHi}</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm">Question papers, booklets, form links and exam dates in one place. Everything is free and needs no login.</p>
        </div>
        <FooterList title="Resources" links={[...navItems.slice(2), { label: "Questions and Answers", href: "/faq" }]} />
        <FooterList title="Exams" links={exams.map((e) => ({ label: e.short, href: `/exams/${e.slug}` }))} />
        <div>
          <h2 className="mb-3 text-lg font-bold text-white">Contact</h2>
          <address className="space-y-1.5 not-italic">
            <p>{site.contact.address}</p>
            <p>{site.contact.phone}</p>
            <p>{site.contact.email}</p>
            {site.preview && <p className="pt-1"><SampleTag /></p>}
          </address>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap space-y-1 py-5 text-base">
          <p>
            <strong className="text-white">Not a government website.</strong> {site.name} is not linked to UPSC, NTA, SSC, IBPS, the Railway Recruitment Boards, CBSE or any other examination body. Always check the official website before you apply.
          </p>
          <p className="flex flex-wrap gap-x-5">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <Link href="/privacy" className="underline underline-offset-4 hover:text-white">Privacy</Link>
            <Link href="/terms" className="underline underline-offset-4 hover:text-white">Terms and disclaimer</Link>
          </p>
        </div>
      </div>
      <a href="#top" aria-label="Back to top" className="to-top fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full border-2 border-white bg-navy text-white shadow-[0_12px_28px_-8px_rgb(15_41_71/0.7)] hover:bg-brick">
        <Icon name="up" className="h-6 w-6" />
      </a>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-3 text-lg font-bold text-white">{title}</h2>
      <ul className="space-y-1.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="underline-offset-4 hover:text-white hover:underline">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
