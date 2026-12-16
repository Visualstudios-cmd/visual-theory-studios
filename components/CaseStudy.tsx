import Link from "next/link";
import { nextProject, type Media, type Project } from "@/data/projects";
import { Art } from "./Art";
import { ProjectPreview } from "./ProjectPreview";
import { Reveal } from "./Reveal";
import { StandpointViewer } from "./StandpointViewer";

function Figure({ media, className = "", caption = "", sizes }: { media: Media; className?: string; caption?: string; sizes: string }) {
  return (
    <figure className={className}>
      <Reveal className="relative aspect-[8/5] overflow-hidden"><Art media={media} sizes={sizes} /></Reveal>
      {media.caption && <figcaption className={`soft type-small mt-3 ${caption}`}>{media.caption}</figcaption>}
    </figure>
  );
}

export function CaseStudy({ project: p }: { project: Project }) {
  const next = nextProject(p.slug);
  const [lead, ...rest] = p.gallery;
  const host = p.live?.href.startsWith("/");

  return (
    <article style={{ background: p.tone }} className="-mb-28 md:-mb-44">
      <header className="shell pt-32 md:pt-44">
        <h1 className="type-page md:!text-[clamp(5rem,11.5vw,13rem)]">{p.title}</h1>
        <div className="grid-12 mt-8 items-end gap-y-8 pb-10 md:mt-12 md:pb-14">
          <p className="type-lead col-span-12 md:col-span-7">{p.summary}</p>
          <dl className="type-small col-span-12 grid grid-cols-2 gap-x-6 md:col-span-4 md:col-start-9">
            <div><dt className="soft">Category</dt><dd>{p.category}</dd></div>
            <div><dt className="soft">Year</dt><dd>{p.year}</dd></div>
          </dl>
        </div>
      </header>

      <div className="relative h-[62svh] min-h-80 overflow-hidden md:h-[88svh]">
        <Art media={p.cover} priority follow play={p.slug === "pinfield"} />
      </div>

      {p.placeholder && (
        <p className="shell type-small soft pt-4">
          Placeholder project. The artwork is original to this site, and the story is sample text to be replaced.
        </p>
      )}

      <section className="shell grid-12 gap-y-10 pt-20 md:pt-32" aria-labelledby="overview">
        <div className="col-span-12 md:col-span-8">
          <h2 id="overview" className="type-sub mb-5">Overview</h2>
          <p className="type-lead">{p.overview}</p>
        </div>
        <div className="col-span-12 md:col-span-3 md:col-start-10">
          <h2 className="type-sub mb-4">Made with</h2>
          <ul className="soft">{p.technologies.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {p.interactive === "standpoint" && <StandpointViewer />}

      {lead && <Figure media={lead} sizes="100vw" className="shell pt-20 md:pt-32" />}

      <div className="shell grid-12 gap-y-16 pt-20 md:pt-36">
        <section className="col-span-12 md:col-span-5">
          <h2 className="type-title">The concept</h2>
          <p className="soft mt-6 max-w-[48ch] text-[1.1875rem]">{p.concept}</p>
        </section>
        <section className="col-span-12 md:col-span-5 md:col-start-8 md:mt-40">
          <h2 className="type-title">Creative direction</h2>
          <p className="soft mt-6 max-w-[48ch] text-[1.1875rem]">{p.direction}</p>
        </section>
      </div>

      {rest[0] && (
        <div className="shell grid-12 pt-20 md:pt-32">
          <Figure media={rest[0]} sizes="(min-width: 768px) 75vw, 100vw" className="col-span-12 md:col-span-9 md:-ml-[var(--gutter)]" caption="md:pl-[var(--gutter)]" />
        </div>
      )}

      <section className="shell grid-12 gap-y-8 pt-20 md:pt-36" aria-labelledby="process">
        <h2 id="process" className="type-title col-span-12 md:col-span-4">Development process</h2>
        <ol className="col-span-12 md:col-span-7 md:col-start-6">
          {p.process.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-y-1 border-t border-line py-6 md:grid-cols-[3rem_10rem_1fr] md:py-8">
              <span className="type-sub soft tabular-nums">{i + 1}</span>
              <h3 className="type-sub">{s.title}</h3>
              <p className="soft col-start-2 md:col-start-3">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {rest.slice(1).map((m, i) => (
        <div key={m.alt} className="shell grid-12 pt-20 md:pt-32">
          <Figure
            media={m} sizes="(min-width: 768px) 66vw, 100vw"
            className={`col-span-12 ${i % 2 ? "md:col-span-7" : "md:col-span-8 md:col-start-5 md:-mr-[var(--gutter)]"}`}
          />
        </div>
      ))}

      <section className="shell grid-12 gap-y-8 pt-20 md:pt-36">
        <h2 className="type-title col-span-12 md:col-span-4">Final result</h2>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <p className="type-lead">{p.result}</p>
          {p.live ? (
            host
              ? <Link href={p.live.href} className="btn mt-10">{p.live.label}</Link>
              : <a href={p.live.href} className="btn mt-10" target="_blank" rel="noopener">{p.live.label}</a>
          ) : (
            <p className="soft mt-8 border-t border-line pt-4">No public link yet.</p>
          )}
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group mt-28 block md:mt-44">
        <div className="shell flex items-baseline justify-between gap-6 pb-6">
          <span className="type-title">Next: {next.title}</span>
          <span className="link shrink-0">View project</span>
        </div>
        <div className="aspect-[4/3] md:aspect-[3/1]"><ProjectPreview project={next} sizes="100vw" /></div>
      </Link>
    </article>
  );
}
