import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/site";

const LAST_UPDATED = articles.map((a) => a.updated).sort().at(-1)!;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: LAST_UPDATED, changeFrequency: "weekly", priority: 0.8 },
    ...articles.map((a) => ({
      url: absoluteUrl(`/blog/${a.slug}`),
      lastModified: a.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
