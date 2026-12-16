"use client";

import { useEffect, useRef, useState } from "react";
import type { SceneName } from "@/lib/gl/scenes";

/** One first paint per frame, so a page full of scenes never blocks scrolling. */
const queue: (() => void)[] = [];
let draining = false;
function enqueue(job: () => void) {
  queue.push(job);
  if (draining) return;
  draining = true;
  const next = () => { queue.shift()?.(); if (queue.length) requestAnimationFrame(next); else draining = false; };
  requestAnimationFrame(next);
}

type Props = {
  scene: SceneName;
  view?: number;
  alt: string;
  /** Slowly orbit while true. */
  active?: boolean;
  /** Turn slightly with the cursor. */
  follow?: boolean;
  /** Let time run, with a pause button. */
  play?: boolean;
};

/** A live 3D view, drawn in code. Still by default, so it costs nothing until touched. */
export function SceneCanvas({ scene, view = 0, alt, active = false, follow = false, play = false }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const on = useRef(active);
  const running = useRef(play);
  const wake = useRef<() => void>(() => {});
  const [state, setState] = useState<"waiting" | "ready" | "off">("waiting");
  const [playing, setPlaying] = useState(play);

  useEffect(() => { on.current = active; wake.current(); }, [active]);

  useEffect(() => {
    const el = canvas.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) { running.current = false; setPlaying(false); }
    let alive = true, visible = false, started = false, raf = 0, last = 0, time = 1.2, phase = 0, amount = 0;
    let yaw = 0, pitch = 0, wantYaw = 0, wantPitch = 0;
    let draw: (() => boolean) | null = null;

    const first = () => {
      if (started) return;
      started = true;
      enqueue(async () => {
        const [{ paint }, { getScene }] = await Promise.all([import("@/lib/gl/renderer"), import("@/lib/gl/scenes")]);
        if (!alive) return;
        const s = getScene(scene);
        draw = () => paint(el, s, { view, time, yaw: yaw + Math.sin(phase) * 11 * amount, pitch: pitch + (1 - Math.cos(phase)) * 1.6 * amount });
        setState(draw() ? "ready" : "off");
        wake.current();
      });
    };
    const tick = (now: number) => {
      const dt = Math.min(0.2, (now - last) / 1000 || 0.016), k = 1 - Math.exp(-4.4 * dt);
      last = now;
      amount += ((on.current ? 1 : 0) - amount) * k;
      if (on.current) phase += dt * 0.75;
      if (on.current || running.current) time += dt * 1.4;
      yaw += (wantYaw - yaw) * k;
      pitch += (wantPitch - pitch) * k;
      draw?.();
      const moving = on.current || running.current || amount > 0.005 || Math.abs(wantYaw - yaw) + Math.abs(wantPitch - pitch) > 0.01;
      if (!moving) phase = 0;
      raf = alive && visible && moving ? requestAnimationFrame(tick) : 0;
    };
    wake.current = () => { if (!raf && draw && visible && !calm) { last = 0; raf = requestAnimationFrame(tick); } else if (!raf && draw) draw(); };

    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) first(); }, { rootMargin: "400px" });
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && running.current) wake.current(); });
    const size = new ResizeObserver(() => { if (!raf) draw?.(); });
    near.observe(el); seen.observe(el); size.observe(el);

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !visible) return;
      wantYaw = (e.clientX / window.innerWidth - 0.5) * 12;
      wantPitch = (0.5 - e.clientY / window.innerHeight) * -2.4;
      wake.current();
    };
    if (follow && !calm) window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      near.disconnect(); seen.disconnect(); size.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [scene, view, follow]);

  return (
    <div className="absolute inset-0 bg-graphite">
      <canvas
        ref={canvas} role="img" aria-label={alt}
        className="h-full w-full transition-opacity duration-500"
        style={{ opacity: state === "ready" ? 1 : 0 }}
      />
      {state === "off" && <p className="soft type-small absolute inset-0 grid place-items-center p-6 text-center">This picture needs WebGL, which is turned off in this browser.</p>}
      {play && state === "ready" && (
        <button
          type="button" className="type-small absolute bottom-4 right-4 min-h-11 cursor-pointer bg-ink px-4 font-[560]"
          onClick={() => { running.current = !running.current; setPlaying(running.current); wake.current(); }}
        >
          {playing ? "Pause" : "Play"}
        </button>
      )}
    </div>
  );
}
