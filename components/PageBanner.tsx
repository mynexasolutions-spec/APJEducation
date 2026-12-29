import Link from "next/link";
import BubbleRow from "./BubbleRow";

interface Props {
  title: string;
  titleHi: string;
  intro: string;
  parent?: { label: string; href: string };
}

export default function PageBanner({ title, titleHi, intro, parent }: Props) {
  return (
    <div className="border-b border-line bg-mist">
      <div className="wrap flex items-center justify-between gap-10 py-8 sm:py-10">
      <div>
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex flex-wrap gap-x-2 text-muted">
            <li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li>
            {parent && <li><span aria-hidden="true">/ </span><Link href={parent.href} className="underline-offset-4 hover:underline">{parent.label}</Link></li>}
            <li aria-current="page"><span aria-hidden="true">/ </span>{title}</li>
          </ol>
        </nav>
        <h1 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{title}</h1>
        <p lang="hi" className="mt-1 font-display text-xl font-semibold text-brick">{titleHi}</p>
        <p className="mt-3 max-w-2xl text-lg">{intro}</p>
      </div>
      <BubbleRow seed={title} />
      </div>
    </div>
  );
}
