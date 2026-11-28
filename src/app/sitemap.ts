import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", ...projects.map((p) => `/work/${p.slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}`, changeFrequency: "monthly", priority: path === "" ? 1 : 0.8 }));
}
