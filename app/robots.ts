import type { MetadataRoute } from "next";
import { urlAbsoluta } from "@/lib/seo";

/** Genera /robots.txt: todo público, con enlace al sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: urlAbsoluta("/sitemap.xml"),
  };
}
