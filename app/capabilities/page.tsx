import type { Metadata } from "next";
import Link from "next/link";
import { Art } from "@/components/Art";
import { Footer } from "@/components/Closing";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Reveal } from "@/components/Reveal";
import { capabilities, type Capability } from "@/data/capabilities";
import { getProject } from "@/data/projects";

export const metadata: Metadata = {
  title: "Capabilities",
  description: "Websites, Roblox games, creative development and digital design, under one roof.",
  alternates: { canonical: "/capabilities" },
};

/** Four sections, four arrangements. */
const layouts = [
  { image: "md:col-span-7 md:-ml-[var(--gutter)]", text: "md:col-span-4 md:col-start-9", aspect: "aspect-[4/3] md:aspect-[6/7]" },
  { image: "md:col-span-12 md:-mx-[var(--gutter)]", text: "md:col-span-6 md:col-start-7 md:mt-14", aspect: "aspect-[4/3] md:aspect-[5/2]" },
  { image: "md:order-2 md:col-span-6 md:col-start-7", text: "md:col-span-5", aspect: "aspect-[4/3] md:aspect-square" },
  { image: "md:order-2 md:col-span-7 md:col-start-6 md:-mr-[var(--gutter)]", text: "md:col-span-4", aspect: "aspect-[4/3] md:aspect-[5/4]" },
];

function Section({ c, i }: { c: Capability; i: number }) {
  const l = layouts[i % layouts.length];
  return (
    <section id={c.id} aria-labelledby={`${c.id}-title`} className="shell pt-24 md:pt-40">
      <h2 id={`${c.id}-title`} className="type-page !text-[clamp(2.2rem,6vw,6.75rem)]">{c.title}</h2>
      <div className="grid-12 mt-8 items-end gap-y-10 md:mt-14">
        <Reveal className={`relative col-span-12 overflow-hidden ${l.aspect} ${l.image}`}>
          <Art media={c.image} sizes="(min-width: 768px) 60vw, 100vw" follow />
        </Reveal>
        <div className={`col-span-12 ${l.text}`}>
          <p className="type-lead">{c.short}</p>
          <p className="soft mt-5 max-w-[52ch]">{c.description}</p>
          <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <div><h3 className="type-sub mb-2">What we do</h3><ul className="soft">{c.services.map((s) => <li key={s}>{s}</li>)}</ul></div>
            <div><h3 className="type-sub mb-2">What you get</h3><ul className="soft">{c.deliverables.map((s) => <li key={s}>{s}</li>)}</ul></div>
          </div>
        </div>
      </div>
      <h3 className="type-sub mt-14 md:mt-20">Related projects</h3>
      <ul className="mt-5 grid gap-x-8 gap-y-6 border-t border-line pt-6 md:grid-cols-2">
        {c.examples.map((slug) => {
          const p = getProject(slug);
          return p && (
            <li key={slug}>
              <Link href={`/work/${slug}`} className="group flex items-center gap-5 md:gap-7">
                <div className="aspect-[8/5] w-32 shrink-0 md:w-52"><ProjectPreview project={p} sizes="210px" /></div>
                <div><p className="type-sub">{p.title}</p><p className="soft type-small mt-1">{p.summary}</p></div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function Capabilities() {
  return (
    <>
      <main id="main">
        <div className="shell pt-32 md:pt-44">
          <h1 className="type-page max-w-[13ch]">One studio, four ways in</h1>
          <div className="grid-12 mt-10 gap-y-8 md:mt-16">
            <p className="type-lead col-span-12 md:col-span-6">
              Most projects need more than one of these. Because they all happen here, a game can have a proper website and a website can have a bit of game in it.
            </p>
            <nav aria-label="Capabilities" className="col-span-12 md:col-span-4 md:col-start-9">
              <ul>{capabilities.map((c) => <li key={c.id}><a href={`#${c.id}`} className="nav-link inline-block">{c.title}</a></li>)}</ul>
            </nav>
          </div>
        </div>
        {capabilities.map((c, i) => <Section key={c.id} c={c} i={i} />)}
      </main>
      <Footer />
    </>
  );
}
