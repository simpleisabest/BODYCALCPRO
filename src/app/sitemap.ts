import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { calculators, categories } from "@/lib/calc/registry";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("/", 1),
    page("/calculators/", 0.9),
    ...categories.map((c) => page(`/categories/${c.id}/`, 0.8)),
    ...calculators.map((c) => page(`/calculators/${c.slug}/`, 0.8)),
    page("/about/", 0.4),
    page("/contact/", 0.3),
    page("/privacy/", 0.3),
    page("/terms/", 0.3),
    page("/disclaimer/", 0.3),
  ];
}
