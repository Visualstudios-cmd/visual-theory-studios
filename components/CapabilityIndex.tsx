"use client";

import Link from "next/link";
import { useState } from "react";
import { Art } from "./Art";
import { capabilities } from "@/data/capabilities";

/** Four disciplines as one typographic list. Pointing at one changes the picture. */
export function CapabilityIndex() {
  const [on, setOn] = useState(0);
  return (
    <section className="shell pt-32 md:pt-52" aria-labelledby="caps">
      <div className="grid-12 items-stretch">
        <div className="relative col-span-4 hidden min-h-[34rem] overflow-hidden bg-graphite md:block">
          {capabilities.map((c, i) => (
            <div
              key={c.id}
              className="absolute inset-0 transition-[clip-path] duration-700 ease-studio"
              style={{
                zIndex: i === on ? 2 : 1,
                clipPath: i === on ? "polygon(0% 0%, 150% 0%, 100% 100%, 0% 100%)" : "polygon(0% 0%, 0% 0%, -50% 100%, 0% 100%)",
              }}
            >
              <Art media={{ ...c.image, alt: "" }} sizes="33vw" />
            </div>
          ))}
        </div>
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <h2 id="caps" className="type-lead mb-10 max-w-[24ch] md:mb-16">What we make, and what we can make for you.</h2>
          <ul>
            {capabilities.map((c, i) => (
              <li key={c.id} className="border-t border-line last:border-b">
                <Link
                  href={`/capabilities#${c.id}`}
                  onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}
                  className={`block py-6 transition-opacity duration-300 md:py-7 ${i === on ? "" : "md:opacity-70"}`}
                >
                  <h3 className="type-title !text-[clamp(1.75rem,3.2vw,3.25rem)]">{c.title}</h3>
                  <p className="soft mt-2">{c.services.join(", ")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
