/**
 * Every project on the site comes from this file.
 *
 * To add one: drop images in /public/work, copy an entry, change the values, and
 * point the cover and gallery at them with { src: "/work/file.webp", alt: "..." }.
 * The Work page, filters, case study, sitemap and "next project" link all
 * update on their own. Array order is display order.
 */

import type { ScreenName } from "@/components/Screens";
import type { SceneName } from "@/lib/gl/scenes";

export const categories = ["Websites", "Games", "Experiments", "Other Builds"] as const;
export type Category = (typeof categories)[number];

/**
 * A picture can be a file you supply or something drawn in code:
 *   { src: "/work/photo.webp", alt: "..." }        an image in /public/work
 *   { scene: "low-tide", view: 0, alt: "..." }     a live 3D scene from lib/gl/scenes.ts
 *   { screen: "offcut", alt: "..." }               an interface from components/Screens.tsx
 *   { posters: 0, alt: "..." }                     the SVG posters
 */
export type Media = { alt: string; caption?: string } & (
  | { src: string }
  | { scene: SceneName; view?: number }
  | { screen: ScreenName }
  | { posters: number }
);

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** One line under the title. */
  summary: string;
  year: number;
  /** true shows a "Placeholder" note on the case study. Remove for real work. */
  placeholder?: boolean;
  /** Show on the homepage. */
  featured?: boolean;
  /** Adds the draggable sculpture to the case study. */
  interactive?: "standpoint";
  /** Background colour of the case study header. Must be dark enough for light text. */
  tone: string;
  cover: Media;
  overview: string;
  concept: string;
  direction: string;
  process: { title: string; text: string }[];
  result: string;
  gallery: Media[];
  technologies: string[];
  /** Leave out while there is nothing public to link to. */
  live?: { label: string; href: string };
};

const scene = (name: SceneName, view: number, alt: string, caption?: string): Media => ({ scene: name, view, alt, caption });
const screen = (name: ScreenName, alt: string, caption?: string): Media => ({ screen: name, alt, caption });

export const projects: Project[] = [
  {
    slug: "standpoint",
    title: "Standpoint",
    category: "Experiments",
    summary: "A sculpture of 26 loose pieces that only makes sense from one place.",
    year: 2026,
    interactive: "standpoint",
    tone: "#1c1f24",
    cover: scene("standpoint", 0, "Pale and cobalt blocks floating apart in a dark space"),
    overview:
      "Standpoint is the piece at the top of this site. It looks like debris until your viewpoint lines up, and then it reads as our mark. Move the view a few degrees and it falls apart again.",
    concept:
      "What you see depends on where you stand. That is the oldest idea in visual theory, and it seemed right to put it at the front door.",
    direction:
      "Two materials, one light, no background. Off-white plaster carries the form and three cobalt pieces give the eye something to track as the arrangement turns.",
    process: [
      { title: "Cut", text: "The flat monogram was sliced along nine lines into 26 pieces." },
      { title: "Project", text: "Each piece was pushed toward or away from the camera and scaled to match, so its outline never moves from the one true viewpoint." },
      { title: "Light", text: "A small WebGL renderer draws the pieces live, with one key light and real shadows falling from piece to piece." },
      { title: "Control", text: "The cursor picks the angle on desktop, and scrolling does it on a phone. When nothing moves, nothing is drawn." },
    ],
    result:
      "A hero that behaves like an object instead of a video. It turns once to show what it is, then waits for you. There is no image or video file behind it, only outlines and light.",
    gallery: [
      scene("standpoint", 1, "The pieces aligned into the letters V and T", "From the one correct viewpoint"),
      scene("standpoint", 2, "The sculpture seen from above and to the right", "From above"),
      scene("standpoint", 3, "The sculpture seen from low on the left", "From below, left of centre"),
      scene("standpoint", 4, "The sculpture seen from behind", "From behind"),
    ],
    technologies: ["WebGL2", "GLSL", "React", "TypeScript"],
    live: { label: "See it on the homepage", href: "/" },
  },
  {
    slug: "stillwater",
    title: "Stillwater",
    category: "Websites",
    summary: "A booking site for a lakeside bathhouse, paced like a visit.",
    year: 2026,
    placeholder: true,
    featured: true,
    tone: "#2b211b",
    cover: scene("stillwater", 0, "A long concrete bathhouse reflected in still water at dusk"),
    overview:
      "Stillwater is a site for an imagined bathhouse on a reservoir. Guests can look around the building, understand what a session involves, and book one.",
    concept:
      "Nobody goes to a bathhouse in a hurry. The site slows the visitor down: one idea per screen, long horizontal images, and a booking step that asks three questions.",
    direction:
      "The palette was taken from the building at dusk. Concrete, wet stone, and the warm light behind the colonnade. Type stays small so the architecture keeps the room.",
    process: [
      { title: "Model", text: "We built the bathhouse in 3D first, so every image on the site shares one place and one hour of the day." },
      { title: "Structure", text: "The page order follows the building: arrive, change, bathe, rest." },
      { title: "Interface", text: "Booking was designed for a phone held in one hand, then widened for desktop." },
    ],
    result:
      "A complete homepage design with desktop and phone layouts. Replace this text with what shipped and what you learned.",
    gallery: [
      screen("stillwater", "Stillwater homepage on desktop and phone", "Homepage, desktop and phone"),
      scene("stillwater", 1, "Concrete columns along the edge of the water", "The colonnade"),
      scene("stillwater", 2, "Stepping stones leading to the bathhouse from above", "Arrival, from above"),
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "WebGL2"],
  },
  {
    slug: "low-tide",
    title: "Low Tide",
    category: "Games",
    summary: "A Roblox island that is twice the size when the water goes out.",
    year: 2026,
    placeholder: true,
    featured: true,
    tone: "#12393c",
    cover: scene("low-tide", 0, "A block-built island with a striped lighthouse and a beached boat"),
    overview:
      "Low Tide is an exploration game concept for Roblox. Every few minutes the sea drops, the seabed opens up, and players have until the bell to see what was under it.",
    concept:
      "The timer is the tide. There is no countdown in the middle of the screen, because players can watch the water and judge for themselves.",
    direction:
      "Big, readable blocks and a lighthouse visible from everywhere, so nobody gets lost. Coral colours appear only on ground that floods, which teaches the rule without a tutorial.",
    process: [
      { title: "Rule", text: "We started with one sentence: the map changes, the players don't." },
      { title: "Terrain", text: "A height function generates the island. One number, the water level, decides what is reachable." },
      { title: "Interface", text: "A tide gauge, a satchel, and a compass. Everything else lives in the world." },
    ],
    result:
      "A playable map layout and interface direction. Replace this text once the experience is public, and add its Roblox link to the project data.",
    gallery: [
      screen("low-tide", "Low Tide gameplay view with tide gauge and satchel", "In-game interface"),
      scene("low-tide", 1, "The whole island seen from the sea", "The island at mid tide"),
      scene("low-tide", 2, "The island from directly above", "Map layout"),
    ],
    technologies: ["Roblox Studio", "Luau", "Figma"],
  },
  {
    slug: "pinfield",
    title: "Pinfield",
    category: "Experiments",
    summary: "8,360 pins showing what two sounds do when they meet.",
    year: 2025,
    placeholder: true,
    featured: true,
    tone: "#101a3d",
    cover: scene("pinfield", 0, "A field of blue and white pins forming overlapping ripples"),
    overview:
      "Pinfield turns wave interference into something with weight. Two sources send ripples across a bed of pins, and the pattern appears where they overlap.",
    concept:
      "Interference is usually drawn as lines on a graph. We wanted it to look like something you could put your hand on.",
    direction:
      "Colour is height. The lowest pins are deep cobalt and the highest are warm white, so the pattern still reads from directly overhead with no shadows at all.",
    process: [
      { title: "Function", text: "Two sine waves with a falloff, sampled on a 110 by 76 grid." },
      { title: "Geometry", text: "One pin is drawn 8,360 times in a single call. Only the heights and colours change between frames." },
      { title: "Time", text: "Moving the phase moves the pattern. It can run forever because nothing is recorded." },
    ],
    result:
      "A live piece that runs in the browser. The next version should respond to a microphone.",
    gallery: [
      scene("pinfield", 1, "The pin field from directly above, reading as a blue and white pattern", "From overhead, height becomes colour"),
      scene("pinfield", 2, "Close view across the tops of the pins", "At pin level"),
    ],
    technologies: ["WebGL2", "GLSL", "TypeScript"],
  },
  {
    slug: "offcut",
    title: "Offcut",
    category: "Websites",
    summary: "A shop for furniture made from what other workshops throw away.",
    year: 2025,
    placeholder: true,
    featured: true,
    tone: "#33251a",
    cover: scene("offcut", 0, "Two wooden armchairs and a stack of timber in hard sunlight"),
    overview:
      "Offcut is a store design for an imagined furniture maker that works only with leftover timber. Because the material varies, no two pieces are the same.",
    concept:
      "Most shops hide variation. Here it is the product, so each chair gets its own page, its own photographs, and a note on where the wood came from.",
    direction:
      "Hard sun, plain wall, real shadows. The layout borrows from a workshop cutting list: dimensions first, then the object, then the price.",
    process: [
      { title: "Object", text: "One chair, designed as a set of straight cuts that small offcuts can supply." },
      { title: "Catalogue", text: "A grid that accepts uneven stock. Sold pieces stay visible as an archive." },
      { title: "Product page", text: "Every view answers a question a buyer would ask in person." },
    ],
    result:
      "A storefront and product page direction. Replace this text with the shipped store and its link.",
    gallery: [
      screen("offcut", "Offcut product page showing a chair with its dimensions", "Product page"),
      scene("offcut", 1, "Close view of an oak chair arm and seat slats", "Seat and arm"),
      scene("offcut", 2, "A stack of oak and walnut offcuts", "The raw material"),
    ],
    technologies: ["Next.js", "TypeScript", "Commerce API"],
  },
  {
    slug: "switchyard",
    title: "Switchyard",
    category: "Games",
    summary: "A night-shift puzzle about getting every train out by morning.",
    year: 2025,
    placeholder: true,
    tone: "#191c33",
    cover: scene("switchyard", 0, "A miniature rail yard at night with coloured freight cars"),
    overview:
      "Switchyard is a puzzle game concept. Trains arrive mixed and have to leave sorted, using six tracks and one set of points.",
    concept:
      "It is a sorting problem dressed as a place. The puzzle is strict, but the yard around it is warm enough that you don't mind being stuck.",
    direction:
      "A tabletop model after dark. Freight colours are the only saturated things on the board, so the puzzle pieces are always the brightest.",
    process: [
      { title: "Paper", text: "The rules were tested with coins and index cards before anything was modelled." },
      { title: "Yard", text: "Tracks are generated from curves, which makes new level layouts quick to try." },
      { title: "Signals", text: "One green light shows the open route. It replaced three separate interface elements." },
    ],
    result:
      "A level layout, an art direction and a working rule set. Replace this text when a build is ready to share.",
    gallery: [
      screen("switchyard", "Switchyard puzzle view with the departure order along the bottom", "Puzzle view"),
      scene("switchyard", 1, "Freight cars waiting at red signals", "At track level"),
      scene("switchyard", 2, "The yard from directly above", "Level layout"),
    ],
    technologies: ["Roblox Studio", "Luau"],
  },
  {
    slug: "common-press",
    title: "Common Press",
    category: "Other Builds",
    summary: "An identity for a print workshop, built from six shapes.",
    year: 2025,
    placeholder: true,
    tone: "#2a2a2c",
    cover: { posters: 0, alt: "Posters in bold geometric patterns laid out across a floor" },
    overview:
      "Common Press is a visual system for an imagined community print workshop. Members can make something that looks like it belongs without asking a designer.",
    concept:
      "A workshop's identity should come from what it prints. So the logo is a blank sheet, and the posters do the talking.",
    direction:
      "Six inks, six shapes, one paper size. The limits are tight enough that any combination holds together.",
    process: [
      { title: "Inks", text: "Colours were picked to overprint well, then cut to the six that stayed distinct." },
      { title: "Shapes", text: "Each poster uses one shape and one operation: repeat, rotate, stack, or slice." },
      { title: "Sheets", text: "The set was laid out together on a floor, which is how it would be judged." },
    ],
    result:
      "A poster set and the rules behind it. Replace this text with the finished identity.",
    gallery: [
      { posters: 1, alt: "All six Common Press posters side by side", caption: "The six posters" },
      { posters: 2, alt: "Posters seen up close across the floor", caption: "Print set, detail" },
    ],
    technologies: ["SVG", "React"],
  },
];

export const featured = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
