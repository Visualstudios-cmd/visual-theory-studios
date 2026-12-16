import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { nav, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}`)].map((path) => ({ url: site.url + path }));
}
