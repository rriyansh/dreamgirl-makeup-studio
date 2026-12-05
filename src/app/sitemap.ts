import type { MetadataRoute } from "next";
import { absoluteUrl, studioRoutes } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return studioRoutes.map((path) => ({ url: absoluteUrl(path) }));
}
