"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { Art } from "./Art";

/** Project thumbnail. Hover or focus and the scene starts to turn. */
export function ProjectPreview({ project, sizes, priority }: { project: Project; sizes: string; priority?: boolean }) {
  const [active, setActive] = useState(false);
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-graphite"
      onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
      onPointerLeave={() => setActive(false)}
    >
      <div className={"scene" in project.cover ? "absolute inset-0" : "media-zoom absolute inset-0"}>
        <Art media={project.cover} sizes={sizes} priority={priority} active={active} />
      </div>
    </div>
  );
}
