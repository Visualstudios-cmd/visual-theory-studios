import Link from "next/link";
import { Art } from "@/components/Art";
import { CapabilityIndex } from "@/components/CapabilityIndex";
import { Footer } from "@/components/Closing";
import { FeaturedWork } from "@/components/FeaturedWork";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Reveal } from "@/components/Reveal";
import { Sculpture } from "@/components/Sculpture";
import { featured } from "@/data/projects";
import { site } from "@/data/site";

export default function Home() {
  const preview = featured[1] ?? featured[0];
  return (
    <>
      <main id="main">
        <section className="relative flex min-h-svh flex-col overflow-hidden md:min-h-[max(100svh,40rem)]">
          <Sculpture className="!absolute inset-x-0 top-14 h-[44svh] md:top-0 md:h-[73%]" />

          <div className="shell relative flex grow flex-col justify-end pb-8 pt-[calc(38svh+2rem)] md:justify-between md:pb-12 md:pt-[60svh] lg:pt-[17svh]">
            <div className="order-2 mt-7 md:order-1 md:mt-0 md:max-w-[23rem] lg:max-w-[19rem] xl:max-w-[23rem]">
              <p className="type-sub font-[440] leading-[1.4]">{site.description}</p>
              <Link href="/work" className="btn mt-7">Explore our work</Link>
            </div>

            <div className="order-1 md:order-2 md:flex md:items-end md:justify-between md:gap-10">
              <h1 className="type-hero uppercase">
                We turn ideas
                <br />
                into digital
                <br />
                experiences.
              </h1>
              <Link href={`/work/${preview.slug}`} className="group hidden w-[19vw] max-w-72 shrink-0 md:block">
                <div className="aspect-[8/5]"><ProjectPreview project={preview} sizes="20vw" priority /></div>
                <p className="type-small mt-3 flex justify-between gap-4"><span className="font-[560]">{preview.title}</span><span className="soft">{preview.category}, {preview.year}{preview.placeholder && " (placeholder)"}</span></p>
              </Link>
            </div>
          </div>
        </section>

        <FeaturedWork projects={featured} />
        <CapabilityIndex />

        <section className="mt-32 bg-graphite md:mt-52" aria-labelledby="studio">
          <div className="grid-12 items-stretch">
            <div className="shell col-span-12 py-20 md:col-span-7 md:py-36">
              <h2 id="studio" className="type-title max-w-[14ch]">It depends where you stand</h2>
              <p className="type-lead mt-10 md:mt-16">
                We believe great digital experiences are built through the intersection of creativity, technology, and thoughtful execution. We take ideas from initial concept to finished experience, focusing on the details that make each project memorable.
              </p>
              <Link href="/about" className="btn btn-line mt-10">About the studio</Link>
            </div>
            <Reveal className="relative col-span-12 min-h-[26rem] md:col-span-5">
              <Art media={{ scene: "standpoint", view: 2, alt: "Part of the Standpoint sculpture seen from above" }} follow />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
