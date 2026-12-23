// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { getPublishedBlogPosts } from "@/lib/blogPosts";
import { routing } from "@/i18n/routing";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

const STATIC_PAGE_PATHS = [
  "",
  "/name-tracing",
  "/letter-tracing",
  "/number-tracing",
  "/cursive-name-tracing",
  "/dotted-name-tracing",
  "/name-tracing-with-lines",
  "/preschool-name-tracing",
  "/kindergarten-name-tracing",
  "/printable-name-tracing",
  "/blog",
  "/about",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedBlogPosts();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of STATIC_PAGE_PATHS) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        changeFrequency: "monthly",
        priority: path === "" ? 1.0 : 0.8,
      });
    }

    for (const post of posts) {
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${post.slug}`,
        lastModified: post.publishedAt ? new Date(post.publishedAt) : undefined,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}