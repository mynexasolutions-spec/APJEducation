import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Icon, { type IconName } from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import SampleTag from "@/components/SampleTag";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us", description: `Get in touch with ${site.name}.` };

const { phone, email, address, hours } = site.contact;

// Phone and email become tappable once the real details are in place.
const rows: { icon: IconName; label: string; value: string; href?: string }[] = [
  { icon: "phone", label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
  { icon: "mail", label: "Email", value: email, href: `mailto:${email}` },
  { icon: "pin", label: "Address", value: address },
  { icon: "clock", label: "Office hours", value: hours },
];

const shortcuts: { icon: IconName; title: string; text: string; href: string }[] = [
  { icon: "paper", title: "Looking for a paper?", text: "Filter by exam and year", href: "/question-papers" },
  { icon: "form", title: "Need a last date?", text: "See forms and official links", href: "/application-forms" },
  { icon: "help", title: "Have a common question?", text: "Read the short answers", href: "/faq" },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" titleHi="संपर्क करें" intro="Ask for a missing paper, report a wrong link or send us a suggestion." />

      <div className="wrap relative -mt-3 pb-14 sm:-mt-6">
          <div className="enter grid overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] lg:grid-cols-[1fr_1.35fr]">
            <section className="flex flex-col bg-navy-deep text-white">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image src="/images/contact.jpg" alt="A student adviser smiling at a help desk" fill priority quality={90} sizes="(max-width: 1023px) 100vw, 540px" className="settle object-cover" />
              </div>
              <div className="flex-1 border-t-4 border-gold p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold leading-tight">
                  Talk to us
                  <span lang="hi" className="block text-lg font-semibold text-[#f3cf74]">हमसे बात करें</span>
                </h2>
                <dl className="mt-6 space-y-5">
                  {rows.map((r) => (
                    <div key={r.label} className="relative flex min-h-11 flex-col justify-center pl-[3.75rem]">
                      <dt className="leading-tight text-[#b9cde0]">
                        <span className="absolute left-0 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#f3cf74]/60 text-[#f3cf74]"><Icon name={r.icon} /></span>
                        {r.label}
                      </dt>
                      <dd className="break-words font-semibold leading-snug">
                        {r.href && !site.preview ? <a href={r.href} className="underline-offset-4 hover:underline">{r.value}</a> : r.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                {site.preview && <p className="mt-6 text-[#dbe7f2]"><SampleTag /> The real details will go here.</p>}
              </div>
            </section>

            <section className="p-6 sm:p-9 lg:p-11">
              <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
                Send a message
                <span lang="hi" className="block text-lg font-semibold text-muted">संदेश भेजें</span>
              </h2>
              <ContactForm />
            </section>
          </div>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {shortcuts.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group flex h-full items-center gap-4 rounded-xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-navy/40 hover:shadow-[0_18px_36px_-24px_rgb(15_41_71/0.7)]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brick text-brick transition-colors duration-300 group-hover:bg-brick group-hover:text-white"><Icon name={s.icon} className="h-6 w-6" /></span>
                  <span>
                    <span className="block font-display text-lg font-bold leading-tight text-navy underline-offset-4 group-hover:underline">{s.title}</span>
                    <span className="block text-muted">{s.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
      </div>
    </>
  );
}
