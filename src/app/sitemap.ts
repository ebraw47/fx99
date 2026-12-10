import type { MetadataRoute } from "next";
import { getSitemapPages } from "@/lib/sitemapData";

/** Next.js default /sitemap.xml — mirrors index.xml page URLs. */
export default function sitemap(): MetadataRoute.Sitemap {
  return getSitemapPages().map((page) => ({
    url: page.loc,
    lastModified: page.lastmod,
    changeFrequency: page.changefreq,
    priority: Number(page.priority),
  }));
}
