# Visual Theory Studios

Next.js 16, TypeScript, Tailwind CSS 4 and Framer Motion.

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Add or replace a project

1. Put images in `public/work/`. Landscape, about 1680 x 1050, WebP or JPG.
2. Open `data/projects.ts`, copy an entry, and change the values. Point `cover` and `gallery` at your
   images like this: `{ src: "/work/my-project.webp", alt: "What the picture shows" }`.
3. Remove `placeholder: true`. Add `live: { label: "Visit the site", href: "https://..." }` if there is a link.

The Work page, filters, case study page, sitemap and "Next" links update on their own.
Array order is display order. `featured: true` puts a project on the homepage.

## The artwork

No image files. The pictures are drawn in the browser:

- `lib/gl/scenes.ts` describes the 3D scenes (boxes, pins, cones). Change a number and the picture changes.
- `lib/gl/renderer.ts` draws them with WebGL2: shadows, reflections, light. One context is shared by the whole site.
- `components/Posters.tsx` is plain SVG. `components/Screens.tsx` holds the interface mockups.

Scenes only redraw while something moves, and stay still for visitors who prefer reduced motion.

## Before you launch

- `data/site.ts`: set your domain, email and social links, then set `emailIsPlaceholder` to `false`.
- Contact form: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_FORM_ENDPOINT` to any service
  that accepts a JSON POST (Formspree, for example). Until then the form tells visitors nothing was sent.
- `data/projects.ts`: six of the seven projects are placeholders.
- Read the promises in `data/capabilities.ts` ("What you get") and `app/about/page.tsx`. Keep only what is true for you.
- Budget ranges are in `components/ContactForm.tsx`.

## Where things are

```
app/          one folder per page, plus metadata, sitemap, 404 and loading state
components/   reusable pieces
data/         all editable content: projects, capabilities, studio details
lib/gl/       the 3D engine and scenes
public/       share image, plus your project images in public/work/
```

Colours, type sizes and shared styles are at the top of `app/globals.css`.
