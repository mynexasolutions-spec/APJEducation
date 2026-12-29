import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon, { type IconName } from "@/components/Icon";
import PageBanner from "@/components/PageBanner";
import SampleTag from "@/components/SampleTag";
import SectionHeading from "@/components/SectionHeading";
import { exams } from "@/data/exams";
import { booklets, papers } from "@/data/resources";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About Us", description: `What ${site.name} offers and how it works.` };

const offers: { icon: IconName; title: string; text: string; href: string; sample?: boolean }[] = [
  { icon: "cap", title: `${exams.length} exams`, text: "Pattern, stages and subjects of each one", href: "/exams" },
  { icon: "paper", title: `${papers.length} question papers`, text: "Sorted by exam and year", href: "/question-papers", sample: true },
  { icon: "book", title: `${booklets.length} booklets`, text: "Short notes for quick revision", href: "/booklets", sample: true },
  { icon: "form", title: "Form links", text: "Last dates and the official website", href: "/application-forms" },
];

const answers: { question: string; answer: "Yes" | "No"; detail: string }[] = [
  { question: "Is there any fee?", answer: "No", detail: "Every file on this website is free to open and download." },
  { question: "Do I need to log in?", answer: "No", detail: "There is no student account. Open a page and start reading." },
  { question: "Do form links go to the official website?", answer: "Yes", detail: "You apply and pay only on the examination body's own website, never through us." },
  { question: "Are exam dates checked?", answer: "Yes", detail: "Dates show the day we last checked them, so you know how fresh they are." },
  { question: "Is practice material passed off as an official paper?", answer: "No", detail: "Anything written by us is clearly marked." },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" titleHi="हमारे बारे में" intro="Good exam material should not depend on how much a student can pay." />

      <section className="wrap grid items-center gap-8 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="enter relative -mt-3 sm:-mt-6 aspect-[3/2] overflow-hidden rounded-2xl border-b-4 border-gold bg-mist shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)]">
          <Image src="/images/about.jpg" alt="A teacher going through a practice paper with two students" fill priority quality={90} sizes="(max-width: 1023px) 100vw, 660px" className="settle object-cover" />
        </div>
        <div className="space-y-4 text-lg lg:pt-10">
          <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
            Less searching, more studying
            <span lang="hi" className="mt-1 block text-lg font-semibold text-muted">खोजने में कम, पढ़ने में ज़्यादा समय</span>
          </h2>
          <p>{site.name} brings together the things a student looks for again and again: old question papers, short notes, the correct form link and the last date.</p>
          <p lang="hi">यहाँ प्रश्न पत्र, पुस्तिकाएँ, आवेदन लिंक और परीक्षा तिथियाँ एक ही जगह मिलती हैं। सब कुछ निःशुल्क है और लॉगिन की ज़रूरत नहीं है।</p>
        </div>
      </section>

      <section className="bg-navy-deep py-12 text-white">
        <div className="wrap">
          <h2 className="reveal text-2xl font-extrabold leading-tight sm:text-3xl">
            What you will find here
            <span lang="hi" className="mt-0.5 block text-lg font-semibold text-[#f3cf74]">यहाँ क्या मिलेगा</span>
          </h2>
          <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => (
              <li key={o.href} className="reveal">
                <Link href={o.href} className="group flex h-full flex-col rounded-xl border border-white/20 bg-white/5 p-5 transition-colors duration-300 hover:border-[#f3cf74] hover:bg-white/10">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-[#f3cf74]/60 text-[#f3cf74] transition-colors duration-300 group-hover:bg-[#f3cf74] group-hover:text-navy-deep"><Icon name={o.icon} className="h-6 w-6" /></span>
                  <span className="mt-4 font-display text-xl font-bold leading-tight underline-offset-4 group-hover:underline">{o.title}</span>
                  <span className="mt-1 text-[#dbe7f2]">{o.text}</span>
                  {site.preview && o.sample && <span className="mt-3"><SampleTag /></span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-14">
        <div className="wrap">
          <SectionHeading title="Our answer sheet" titleHi="हमारी उत्तर पुस्तिका" />
          {/* Laid out like an OMR sheet, with our own answers filled in. */}
          <ol className="overflow-clip rounded-2xl border border-line bg-white shadow-[0_30px_60px_-44px_rgb(15_41_71/0.7)]">
            {answers.map((a, i) => (
              <li key={a.question} className="flex flex-col gap-4 border-b border-line p-5 last:border-b-0 sm:flex-row sm:items-center sm:px-8">
                <span aria-hidden="true" className="hidden w-8 shrink-0 font-display text-2xl font-bold text-brick sm:block">{i + 1}</span>
                <div className="flex-1">
                  <h3 className="text-lg font-bold leading-snug text-navy sm:text-xl">{a.question}</h3>
                  <p>{a.detail}</p>
                </div>
                <p className="flex shrink-0 gap-6">
                  <span className="sr-only">Our answer: {a.answer}</span>
                  {(["Yes", "No"] as const).map((option) => (
                    <span key={option} aria-hidden="true" className={`flex items-center gap-2 ${option === a.answer ? "font-bold text-navy" : "text-muted"}`}>
                      <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-navy">
                        {option === a.answer && <span className="fill-in h-5 w-5 rounded-full bg-navy" />}
                      </span>
                      {option}
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-6 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-14">
        <div className="max-w-3xl border-l-4 border-brick pl-5 sm:pl-7">
          <h2 className="text-2xl font-extrabold leading-tight text-navy">We are not a government website</h2>
          <p className="mt-2">{site.name} is independent. It is not linked to UPSC, NTA, SSC, IBPS, the Railway Recruitment Boards, CBSE or any ministry. Exam names are used only to help students find the right material.</p>
        </div>
        <p className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn-main">Contact us</Link>
          <Link href="/faq" className="btn-quiet">Read common questions</Link>
        </p>
      </section>
    </>
  );
}
