// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { getPublishedBlogPosts } from "@/lib/blogPosts";
import { routing } from "@/i18n/routing";
import { toolPath, toolSlugs } from "@/lib/toolSlugs";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

const STATIC_PAGE_PATHS = [
  "",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedBlogPosts();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const slug of Object.keys(toolSlugs)) {
      entries.push({
        url: `${SITE_URL}${toolPath(locale, slug)}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
    for (const path of STATIC_PAGE_PATHS) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: path === "" ? 1.0 : 0.8,
      });
    }

  }

  for (const path of ["/about", "/privacy", "/terms"]) {
    entries.push({
      url: `${SITE_URL}/en${path}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }
  entries.push({
    url: `${SITE_URL}/en/blog`,
    changeFrequency: "monthly",
    priority: 0.8,
  });
  for (const post of posts) {
    entries.push({
      url: `${SITE_URL}/en/blog/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
