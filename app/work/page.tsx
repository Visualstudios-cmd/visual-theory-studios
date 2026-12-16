import type { Metadata } from "next";
import { Footer } from "@/components/Closing";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, games, experiments and other builds by Visual Theory Studios.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <main id="main">
        <div className="shell grid-12 items-end gap-y-6 pb-14 pt-32 md:pb-24 md:pt-44">
          <h1 className="type-page col-span-12 md:col-span-8">Work</h1>
          <p className="soft col-span-12 max-w-[38ch] md:col-span-4">
            Sites, games, and things that started as a question. Each one opens into the full story of how it was made.
          </p>
        </div>
        <WorkIndex />
      </main>
      <Footer />
    </>
  );
}
