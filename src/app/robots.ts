import type { MetadataRoute } from "next";
import { ACADEMY_INFO } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/admin"],
      },
    ],
    sitemap: `${ACADEMY_INFO.siteUrl}/sitemap.xml`,
  };
}
