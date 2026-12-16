"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { nav, site } from "@/data/site";
import { Mark } from "./Logo";

export function Header() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Leaves while reading down, returns as soon as you head back up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    if (Math.abs(y - prev) > 4) setHidden(y > prev && y > 240);
  });

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
      if (e.key !== "Tab") return;
      const stops = [toggle.current!, ...panel.current!.querySelectorAll<HTMLElement>("a")];
      const i = stops.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const current = (href: string) => (path === href || path.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-studio ${
          hidden && !open ? "-translate-y-full" : ""
        } ${solid || open ? "bg-ink" : ""}`}
      >
        <div className="shell flex h-18 items-center justify-between md:h-20">
          <Link href="/" className="flex items-center gap-3.5 py-2" aria-label={`${site.name}, home`}>
            <Mark className="h-[1.15rem] w-auto" />
            <span className="type-small font-[560] [font-stretch:106%]">{site.name}</span>
          </Link>
          <nav aria-label="Main" className="hidden gap-9 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="nav-link type-small" aria-current={current(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <button
            ref={toggle}
            type="button"
            className="type-small -mr-2 min-h-11 px-2 font-[560] md:hidden"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            ref={panel}
            className="shell fixed inset-0 z-40 flex flex-col justify-end bg-ink pb-10 md:hidden"
            initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 130%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 0%)" }}
            transition={{ duration: 0.5, ease: [0.22, 0.8, 0.2, 1] }}
          >
            <nav aria-label="Menu" className="flex flex-col">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={current(n.href)}
                  className="border-t border-line py-4 text-[2.5rem] font-[560] leading-none tracking-[-0.04em] [font-stretch:112%] aria-[current=page]:text-sky"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <p className="soft mt-8">{site.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
