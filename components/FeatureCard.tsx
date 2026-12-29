import type { ReactNode } from "react";
import Image from "next/image";

interface Props {
  image: string;
  imageAlt: string;
  /** Short line above the title, such as "In 7 days". */
  lead?: string;
  title: string;
  titleHi?: string;
  priority?: boolean;
  children: ReactNode;
}

/** Large navy card with a photo on one side, for the one thing a page wants to point out. */
export default function FeatureCard({ image, imageAlt, lead, title, titleHi, priority, children }: Props) {
  return (
    <section className="grid overflow-clip rounded-2xl bg-navy-deep text-white shadow-[0_40px_80px_-48px_rgb(15_41_71/0.7)] md:grid-cols-2">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Image src={image} alt={imageAlt} fill priority={priority} quality={90} sizes="(max-width: 767px) 100vw, 620px" className="object-cover" />
      </div>
      <div className="flex flex-col justify-center border-t-4 border-gold p-6 sm:p-8 md:border-l-4 md:border-t-0 lg:p-12">
        {lead && <p className="mb-2 font-display text-xl font-bold text-[#f3cf74] sm:text-2xl">{lead}</p>}
        <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
          {title}
          {titleHi && <span lang="hi" className="mt-1 block text-lg font-semibold text-[#f3cf74]">{titleHi}</span>}
        </h2>
        {children}
      </div>
    </section>
  );
}
