import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

const LAST_MODIFIED = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  return allRoutes().map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.updated ? new Date(r.updated) : LAST_MODIFIED,
    changeFrequency: r.group === "legal" ? "yearly" : r.group === "guias" ? "monthly" : "weekly",
    priority: r.priority,
  }));
}
