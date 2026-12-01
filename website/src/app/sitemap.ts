import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { status } from "@/lib/status";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/governance/", "/privacy/", "/accessibility/"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: status.asOf,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));
}
