import type { Metadata } from "next";
import { Email, Footer, Phone } from "@/components/Closing";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Visual Theory Studios about the thing you want to make.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <main id="main" className="shell pt-32 md:pt-44">
        <h1 className="type-page max-w-[11ch]">Tell us what you’re picturing</h1>
        <div className="grid-12 gap-y-14 pt-12 md:pt-24">
          <div className="col-span-12 md:col-span-4">
            <p className="type-lead">A rough idea is enough. We’ll ask the questions that turn it into a plan.</p>
            <h2 className="type-sub mt-10">{site.phone ? "Prefer email or phone?" : "Prefer email?"}</h2>
            <p className="mt-2"><Email /></p>
            {site.phone && <p className="mt-2"><Phone /></p>}
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6"><ContactForm /></div>
        </div>
      </main>
      <Footer cta={false} />
    </>
  );
}
