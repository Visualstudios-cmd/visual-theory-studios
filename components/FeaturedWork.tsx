import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectEntry } from "./ProjectEntry";

/** Each slot is a composition, not a card. Slots repeat if there are more projects. */
const slots = [
  { cell: "col-span-12 -mx-[var(--gutter)] [&_a>div:last-child]:px-[var(--gutter)]", aspect: "aspect-[4/3] md:aspect-[21/9]", sizes: "100vw" },
  { cell: "col-span-12 md:col-span-7", aspect: "aspect-[4/3] md:aspect-[8/7]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cell: "col-span-10 col-start-3 md:col-span-4 md:col-start-9 md:mt-[38%]", narrow: true, aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 84vw" },
  { cell: "col-span-12 md:col-span-11 md:col-start-2", aspect: "aspect-[4/3] md:aspect-[8/5]", sizes: "(min-width: 768px) 62vw, 100vw", side: true },
];

export function FeaturedWork({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="shell pt-24 md:pt-40" aria-labelledby="featured">
      <div className="mb-10 flex items-baseline justify-between gap-6 md:mb-16">
        <h2 id="featured" className="type-title">Selected work</h2>
        <Link href="/work" className="link shrink-0">All projects</Link>
      </div>
      <div className="grid-12 gap-y-20 md:gap-y-36">
        {projects.map((p, i) => {
          const { cell, ...rest } = slots[i % slots.length];
          return <div key={p.slug} className={cell}><ProjectEntry project={p} {...rest} /></div>;
        })}
      </div>
    </section>
  );
}
