import Link from "next/link";
import { nav, site } from "@/data/site";
import { Mark } from "./Logo";

/** Closing call to action and footer. Hidden CTA on the contact page. */
export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="mt-28 md:mt-44">
      {cta && (
        <section className="shell relative overflow-hidden border-t border-line pb-20 pt-16 md:pb-28 md:pt-24" aria-labelledby="closing">
          <Mark className="pointer-events-none absolute -right-[6%] top-1/2 hidden w-[46%] -translate-y-1/2 text-graphite md:block" />
          <h2 id="closing" className="type-hero relative uppercase">
            Have
            <br />
            something
            <br />
            in mind?
          </h2>
          <div className="relative mt-10 flex flex-wrap items-center gap-x-10 gap-y-6 md:mt-14">
            <Link href="/contact" className="btn">Start a conversation</Link>
            <p className="type-sub font-[440]">Let’s build something worth experiencing.</p>
          </div>
        </section>
      )}
      <div className="shell grid-12 gap-y-10 border-t border-line pb-10 pt-12">
        <p className="soft type-small col-span-12 max-w-[32ch] md:col-span-5">{site.description}</p>
        <ul className="type-small col-span-5 md:col-span-2 md:col-start-7">
          {nav.map((n) => (
            <li key={n.href}><Link href={n.href} className="nav-link inline-block">{n.label}</Link></li>
          ))}
        </ul>
        <div className="col-span-7 md:col-span-4">
          <Social />
          <p className="type-small mt-4 max-[374px]:text-[0.8125rem]"><Email /></p>
          {site.phone && <p className="type-small mt-2"><Phone /></p>}
        </div>
        <p className="soft type-small col-span-12">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}

export function Email({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      <a href={`mailto:${site.email}`} className="link [overflow-wrap:anywhere]">{site.email}</a>
      {site.emailIsPlaceholder && <span className="soft"> (placeholder)</span>}
    </span>
  );
}

export function Phone() {
  return <a href={`tel:+1${site.phone.replace(/\D/g, "")}`} className="link whitespace-nowrap">{site.phone}</a>;
}

export function Social() {
  return (
    <ul className="type-small">
      {site.social.map((s) =>
        s.href ? (
          <li key={s.label}><a href={s.href} className="nav-link inline-block" rel="me noopener" target="_blank">{s.label}</a></li>
        ) : (
          <li key={s.label} className="py-[0.6rem]">{s.label} <span className="soft">(not linked yet)</span></li>
        ),
      )}
    </ul>
  );
}
