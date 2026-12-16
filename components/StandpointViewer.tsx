"use client";

import { useState } from "react";
import { Sculpture } from "./Sculpture";

export function StandpointViewer() {
  const [v, setV] = useState(0.12);
  return (
    <section className="shell py-24 md:py-36" aria-labelledby="try">
      <div className="grid-12 items-end gap-y-8">
        <h2 id="try" className="type-title col-span-12 md:col-span-7">Find the one spot where it lines up</h2>
        <p className="soft col-span-12 md:col-span-4 md:col-start-9">Drag the handle to walk around the sculpture.</p>
      </div>
      <div className="mt-6 overflow-hidden">
        <Sculpture value={v} className="aspect-[4/3] md:aspect-[21/10]" />
      </div>
      <input
        type="range" min={0} max={1} step={0.0125} value={v}
        onChange={(e) => setV(Number(e.target.value))}
        className="view-range" aria-label="Viewing angle"
        aria-valuetext={Math.abs(v - 0.5) < 0.02 ? "Aligned" : `${Math.round((v - 0.5) * 92)} degrees off centre`}
      />
    </section>
  );
}
