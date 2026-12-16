"use client";

import { useEffect, useRef, useState } from "react";
import { Mark } from "./Logo";

const SWING = 46; // degrees either side of the one true viewpoint

/**
 * The Standpoint sculpture, live. Without `value` it follows the cursor
 * (or scroll on touch screens). With `value`, 0 to 1, it is controlled from outside.
 */
export function Sculpture({ className = "", value }: { className?: string; value?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const want = useRef({ yaw: 0, pitch: 0 });
  const wake = useRef<() => void>(() => {});
  const [state, setState] = useState<"waiting" | "ready" | "off">("waiting");
  const controlled = value !== undefined;

  useEffect(() => {
    if (value === undefined) return;
    want.current.yaw = (value * 2 - 1) * SWING;
    wake.current();
  }, [value]);

  useEffect(() => {
    const el = canvas.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let yaw = controlled ? want.current.yaw : 0, pitch = 0, raf = 0, alive = true, moved = false, intro = 0, last = 0, visible = true;
    let draw: (() => boolean) | null = null;

    const tick = (now: number) => {
      if (intro && !moved) {
        // One slow look around the object, then back to where it makes sense.
        const t = Math.min(1, (now - intro) / 4600);
        want.current = { yaw: -36 * Math.sin(Math.PI * t) ** 2, pitch: 5 * Math.sin(Math.PI * t) ** 2 };
        if (t === 1) intro = 0;
      } else intro = 0;
      const dt = Math.min(0.2, (now - last) / 1000 || 0.016);
      last = now;
      const k = calm ? 1 : 1 - Math.exp(-5 * dt); // same speed at any frame rate
      yaw += (want.current.yaw - yaw) * k;
      pitch += (want.current.pitch - pitch) * k;
      const rest = Math.abs(want.current.yaw - yaw) + Math.abs(want.current.pitch - pitch) < 0.02;
      if (rest) ({ yaw, pitch } = want.current);
      draw?.();
      raf = alive && visible && (intro || !rest) ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => { if (!raf && draw && visible) { last = 0; raf = requestAnimationFrame(tick); } };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      moved = true;
      const x = (e.clientX / window.innerWidth) * 2 - 1, y = (e.clientY / window.innerHeight) * 2 - 1;
      const ease = (v: number) => Math.sign(v) * Math.max(0, Math.abs(v) - 0.05) / 0.95; // easy to land on the aligned view
      want.current = { yaw: ease(x) * SWING, pitch: ease(x) && ease(y) * 7 };
      wake.current();
    };
    const onLeave = () => { want.current = { yaw: 0, pitch: 0 }; wake.current(); };
    const onScroll = () => {
      if (window.matchMedia("(hover: hover)").matches || !visible) return;
      moved = true;
      want.current = { yaw: -Math.min(1, window.scrollY / window.innerHeight) * SWING, pitch: 0 };
      wake.current();
    };

    void Promise.all([import("@/lib/gl/renderer"), import("@/lib/gl/scenes")]).then(([{ paint }, { getScene }]) => {
      if (!alive) return;
      const s = getScene("standpoint");
      draw = () => {
        const ar = el.clientWidth / Math.max(1, el.clientHeight);
        const ty = Math.max(controlled ? 0.2 : 0.27, 0.262 / ar), tx = ty * ar;
        // Wide boxes place the mark toward the right. Narrow ones centre it.
        const sx = !controlled && ar > 1.3 ? 1 - 0.335 / tx : 0;
        return paint(el, s, { view: 1, yaw, pitch, transparent: true, frame: { tx, ty, sx, sy: controlled ? 0 : 0.02 } });
      };
      const ok = draw();
      setState(ok ? "ready" : "off");
      if (ok && !controlled && !calm) { intro = performance.now() + 500; wake.current(); }
    });

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    const ro = new ResizeObserver(() => { if (!raf) draw?.(); });
    io.observe(el); ro.observe(el);
    if (!controlled && !calm) {
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [controlled]);

  return (
    <div className={`relative ${className}`} role="img" aria-label="Pale and cobalt blocks that line up to form the letters V and T">
      <canvas ref={canvas} className="absolute inset-0 h-full w-full transition-opacity duration-700" style={{ opacity: state === "ready" ? 1 : 0 }} />
      {state === "off" && <Mark className="absolute right-[8%] top-1/4 h-1/2 max-w-[84%]" />}
    </div>
  );
}
