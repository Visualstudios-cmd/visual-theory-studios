import type { Media } from "./projects";

export type Capability = {
  id: string;
  title: string;
  services: string[];
  short: string;
  description: string;
  /** What a client walks away with. */
  deliverables: string[];
  /** Slugs from data/projects.ts */
  examples: string[];
  image: Media;
};

export const capabilities: Capability[] = [
  {
    id: "digital-experiences",
    title: "Digital experiences",
    services: ["Website design", "Frontend development", "Interactive websites"],
    short: "Websites people remember visiting.",
    description:
      "We design and build websites as one job. The person deciding how a page moves is the person writing the code that moves it, so what you approve is what goes live.",
    deliverables: ["A designed and built site", "Content you can edit yourself", "Source code, handed over"],
    examples: ["stillwater", "offcut"],
    image: { scene: "stillwater", view: 1, alt: "Concrete columns beside still water" },
  },
  {
    id: "game-development",
    title: "Game development",
    services: ["Roblox experiences", "Gameplay systems", "Game environments", "UI and UX"],
    short: "Worlds with rules worth learning.",
    description:
      "We start with the rule that makes a game worth playing, then build the world around it. Systems, environments and interface are developed together so each one explains the others.",
    deliverables: ["A playable build", "Documented gameplay systems", "Environment and interface assets"],
    examples: ["low-tide", "switchyard"],
    image: { scene: "low-tide", view: 1, alt: "A block-built island with a lighthouse" },
  },
  {
    id: "creative-development",
    title: "Creative development",
    services: ["Interactive concepts", "Digital experiments", "Custom digital projects"],
    short: "Things that don't have a category yet.",
    description:
      "Some ideas need a prototype before they need a plan. We build small, odd, working things to find out whether the big version is worth making.",
    deliverables: ["A working prototype", "An honest read on what to do next", "Everything needed to take it further"],
    examples: ["standpoint", "pinfield"],
    image: { scene: "pinfield", view: 2, alt: "Rows of blue and white pins at different heights" },
  },
  {
    id: "digital-design",
    title: "Digital design",
    services: ["Branding", "Interface design", "Visual systems"],
    short: "Systems that hold up without us.",
    description:
      "A good identity is a short list of decisions that other people can follow. We make the decisions, write them down, and test them on real things before handing them over.",
    deliverables: ["Identity and usage rules", "Interface components", "Templates for everyday use"],
    examples: ["common-press", "offcut"],
    image: { posters: 0, alt: "Geometric posters laid out across a floor" },
  },
];
