"use client";

import Image from "next/image";
import type { Media } from "@/data/projects";
import { Posters } from "./Posters";
import { SceneCanvas } from "./SceneCanvas";
import { Screen } from "./Screens";

type Props = { media: Media; sizes?: string; priority?: boolean; active?: boolean; follow?: boolean; play?: boolean };

/**
 * Fills its positioned parent with whatever the project data asks for:
 * a photo or screenshot, a live scene, an interface design, or the poster SVGs.
 */
export function Art({ media: m, sizes = "100vw", priority, active, follow, play }: Props) {
  if ("src" in m) return <Image src={m.src} alt={m.alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  if ("screen" in m) return <Screen name={m.screen} alt={m.alt} />;
  if ("posters" in m) return <Posters view={m.posters} alt={m.alt} />;
  return <SceneCanvas scene={m.scene} view={m.view} alt={m.alt} active={active} follow={follow} play={play} />;
}
