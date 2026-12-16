import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "./Reveal";

type Props = {
  project: Project;
  /** Tailwind aspect classes for the image. */
  aspect: string;
  sizes: string;
  /** Puts the words beside the image instead of under it. */
  side?: boolean;
  /** Stacks the details for narrow columns. */
  narrow?: boolean;
  priority?: boolean;
  level?: "h2" | "h3";
};

/** One project in a layout. Position and size are decided by the parent grid. */
export function ProjectEntry({ project: p, aspect, sizes, side, narrow, priority, level: H = "h3" }: Props) {
  return (
    <Link href={`/work/${p.slug}`} className={`group block ${side ? "md:grid-12 md:items-end" : ""}`}>
      <Reveal className={`${aspect} ${side ? "md:col-span-8" : ""}`}>
        <ProjectPreview project={p} sizes={sizes} priority={priority} />
      </Reveal>
      <div className={side ? "mt-5 md:col-span-4 md:mt-0 md:pb-1" : `mt-5 ${narrow ? "" : "gap-x-10 md:flex md:items-baseline md:justify-between"}`}>
        <div>
          <H className={side ? "type-title" : "type-title !text-[clamp(1.75rem,3vw,3rem)]"}>{p.title}</H>
          <p className="soft mt-2 max-w-[42ch]">{p.summary}</p>
        </div>
        <div className={`type-small mt-3 flex flex-wrap gap-x-5 gap-y-1 md:shrink-0 ${side ? "md:mt-8 md:flex-wrap" : narrow ? "" : "md:mt-0"}`}>
          <span className="soft">{p.category}, {p.year}{p.placeholder && " (placeholder)"}</span>
          <span className="link self-start whitespace-nowrap font-[560]">View project</span>
        </div>
      </div>
    </Link>
  );
}
