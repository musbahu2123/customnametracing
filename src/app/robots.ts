import { getSiteUrl } from "@/lib/site-url";
// src/app/robots.ts
import type { MetadataRoute } from "next";

const SITE_URL =
  getSiteUrl();

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}