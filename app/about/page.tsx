import type { Metadata } from "next";
import { Art } from "@/components/Art";
import { Footer } from "@/components/Closing";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "How Visual Theory Studios thinks, works, and decides when something is finished.",
  alternates: { canonical: "/about" },
};

const approach = [
  { title: "Find the idea", text: "We ask what a visitor should remember the next day. If nobody can answer in one sentence, we keep talking." },
  { title: "Make it move early", text: "A rough thing you can click beats a polished thing you can only look at. You see a working version before you see a finished one." },
  { title: "Build it properly", text: "Design and code happen side by side. When one changes, the other answers the same day." },
  { title: "Finish", text: "Loading states, empty pages, small screens, slow phones. The last ten percent is where a project starts to feel real." },
];

const differences = [
  { title: "Games taught us to design", text: "In a game, if people don’t understand something within a few seconds, they leave. We hold websites to the same standard." },
  { title: "We make our own pictures", text: "Every picture on this site is drawn by code while you look at it. Point at one of the 3D projects and it starts to turn." },
  { title: "We say what’s unfinished", text: "Concepts are labelled as concepts. You won’t find invented numbers or borrowed logos on our pages." },
];

export default function About() {
  return (
    <>
      <main id="main">
        <div className="shell pt-32 md:pt-44">
          <h1 className="type-page">
            We study how things look, then build things worth looking at
          </h1>
        </div>

        <div className="grid-12 mt-14 md:mt-24">
          <Reveal className="relative col-span-12 aspect-[4/3] md:col-span-9 md:aspect-[2/1]">
            <Art media={{ scene: "standpoint", view: 4, alt: "Standpoint, a sculpture of floating blocks, seen from behind" }} follow />
          </Reveal>
          <p className="type-small soft shell col-span-12 mt-3 md:col-span-3 md:mt-0 md:self-end md:pl-0">Standpoint from behind. From the front, these pieces are our logo.</p>
        </div>

        <section className="shell grid-12 pt-20 md:pt-36" aria-labelledby="intro">
          <h2 id="intro" className="type-sub col-span-12 mb-5 md:col-span-3">The studio</h2>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <p className="type-lead">Visual Theory Studios is an independent creative studio. We design and build websites, games, interactive pieces, and the occasional thing that is hard to name.</p>
            <p className="soft mt-7 max-w-[58ch]">Being independent means we choose projects for what they could become. It also means the people you talk to are the people doing the work.</p>
          </div>
        </section>

        <section className="mt-24 bg-graphite md:mt-44" aria-labelledby="philosophy">
          <div className="grid-12 items-stretch">
            <Reveal className="relative col-span-12 min-h-[24rem] md:col-span-5 md:min-h-[44rem]">
              <Art media={{ scene: "pinfield", view: 1, alt: "Blue and white pins seen from overhead, forming rings" }} />
            </Reveal>
            <div className="shell col-span-12 flex flex-col justify-between gap-12 py-16 md:col-span-7 md:py-24">
              <h2 id="philosophy" className="type-title max-w-[16ch]">We keep changing seats</h2>
              <div className="max-w-[54ch] md:ml-auto">
                <p className="text-[1.1875rem]">A page looks different to the person who made it and the person who just arrived. Most design problems come from forgetting that.</p>
                <p className="soft mt-5">We look at the work as a first-time visitor, on a small phone, with the sound off, in a hurry. When it holds together from all of those places, it’s ready.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="shell pt-24 md:pt-44" aria-labelledby="approach">
          <h2 id="approach" className="type-title">How a project goes</h2>
          <ol className="mt-10 md:mt-20">
            {approach.map((s, i) => (
              <li key={s.title} className="border-t border-line py-7 md:grid-12 md:py-10">
                <h3 className={`type-title !text-[clamp(1.6rem,2.9vw,3rem)] md:col-span-6 ${["", "md:col-start-2", "md:col-start-3", "md:col-start-4"][i]}`}>
                  <span className="soft tabular-nums">{i + 1}</span>&ensp;{s.title}
                </h3>
                <p className="soft mt-3 md:col-span-3 md:col-start-10 md:mt-1">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="shell grid-12 gap-y-12 pt-24 md:pt-44" aria-labelledby="different">
          <div className="col-span-12 md:col-span-5">
            <h2 id="different" className="type-title max-w-[12ch]">What makes our work different</h2>
            <Reveal className="relative mt-10 aspect-[4/3] md:mt-16 md:aspect-[4/5]">
              <Art media={{ scene: "low-tide", view: 2, alt: "A block-built island from directly above" }} />
            </Reveal>
          </div>
          <div className="col-span-12 flex flex-col justify-end gap-12 md:col-span-6 md:col-start-7 md:gap-20">
            {differences.map((d) => (
              <div key={d.title}><h3 className="type-lead">{d.title}</h3><p className="soft mt-3 max-w-[50ch]">{d.text}</p></div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
