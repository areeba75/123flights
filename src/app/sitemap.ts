import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// TODO: add each route here as it is built (see CLAUDE.md "Routes"). Never list /thank-you.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: "weekly", priority: 1 }];
}
