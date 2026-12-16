"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, projects, type Category } from "@/data/projects";
import { readParam, writeParam } from "@/lib/url";
import { ProjectEntry } from "./ProjectEntry";

type Filter = Category | "All projects";
const filters: Filter[] = ["All projects", ...categories];
const key = (f: string) => f.toLowerCase().replace(/\s+/g, "-");

const full = { cell: "md:col-span-12", aspect: "aspect-[4/3] md:aspect-[2/1]", sizes: "100vw" };
const wide = { aspect: "aspect-[4/3] md:aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" };
const tall = { narrow: true, aspect: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 100vw" };
/** Seven-beat rhythm. Filtering re-flows whatever is left through the same beats. */
const rhythm = [
  full,
  { cell: "md:col-span-7", ...wide },
  { cell: "md:col-span-5 md:mt-40", ...tall },
  { cell: "md:col-span-5", ...tall },
  { cell: "md:col-span-7 md:mt-40", ...wide },
  full,
  { cell: "md:col-span-9 md:col-start-4", aspect: "aspect-[4/3] md:aspect-[8/5]", sizes: "(min-width: 768px) 75vw, 100vw" },
];

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("All projects");
  const shown = projects.filter((p) => filter === "All projects" || p.category === filter);

  useEffect(() => {
    const found = filters.find((f) => key(f) === readParam("type"));
    if (found) setFilter(found);
  }, []);

  const pick = (f: Filter) => {
    setFilter(f);
    writeParam("type", f === "All projects" ? null : key(f));
  };

  return (
    <>
      <div className="shell mb-10 md:mb-14">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-7 gap-y-1 border-b border-line">
          {filters.map((f) => {
            const count = f === "All projects" ? projects.length : projects.filter((p) => p.category === f).length;
            return (
              <button
                key={f} type="button" aria-pressed={filter === f} onClick={() => pick(f)}
                className={`relative min-h-12 cursor-pointer py-3 transition-colors ${filter === f ? "" : "text-muted hover:text-paper"}`}
              >
                {f} <span className="type-small tabular-nums text-muted">{count}</span>
                {filter === f && <motion.span layoutId="filter" className="absolute inset-x-0 -bottom-px h-[3px] bg-cobalt" transition={{ duration: 0.45, ease: [0.22, 0.8, 0.2, 1] }} />}
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          className="shell grid-12 gap-y-16 md:gap-y-28"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}
        >
          {shown.map((p, i) => {
            const { cell, ...rest } = rhythm[i % rhythm.length];
            return <li key={p.slug} className={`col-span-12 ${cell}`}><ProjectEntry project={p} {...rest} level="h2" priority={i === 0} /></li>;
          })}
        </motion.ul>
      </AnimatePresence>
    </>
  );
}
