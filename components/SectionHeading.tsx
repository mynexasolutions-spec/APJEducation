import Link from "next/link";

interface Props {
  title: string;
  titleHi?: string;
  link?: { label: string; href: string };
}

export default function SectionHeading({ title, titleHi, link }: Props) {
  return (
    <div className="reveal mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b-2 border-gold pb-3">
      <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">
        {title}
        {titleHi && <span lang="hi" className="mt-0.5 block text-lg font-semibold text-muted">{titleHi}</span>}
      </h2>
      {link && <Link href={link.href} className="textlink">{link.label}</Link>}
    </div>
  );
}
