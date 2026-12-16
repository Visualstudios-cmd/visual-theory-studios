"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Opens an image along the angle of the mark, once, as it scrolls into view.
 * Only imagery uses this. Text is never hidden behind an animation.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion();
  return (
    // The outer box is what gets observed: a clipped element reports only its clipped area.
    <motion.div className={className} initial={still ? false : "shut"} whileInView="open" viewport={{ once: true, amount: 0.15 }}>
      <motion.div
        data-reveal
        className="relative h-full w-full"
        variants={{
          shut: { clipPath: "polygon(0% 0%, 0% 0%, -42% 100%, 0% 100%)" },
          open: { clipPath: "polygon(0% 0%, 145% 0%, 103% 100%, 0% 100%)" },
        }}
        transition={{ duration: 1.1, ease: [0.22, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
