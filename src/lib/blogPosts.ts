// src/lib/blogPosts.ts
// Direct MongoDB helpers for server components.
// NEVER fetch(`${SITE_URL}/api/...`) in RSC. It fails on Vercel SSR.
import "server-only";
import dbConnect from "@/lib/dbConnect";
import BlogPost from "@/models/BlogPost";

/* Related categories map */
function getRelatedCategories(category: string): string[] {
  const map: Record<string, string[]> = {
    "Name Tracing": ["Handwriting", "Parenting Tips", "Teacher Resources"],
    Handwriting: ["Name Tracing", "Fine Motor Skills", "Teacher Resources"],
    "Parenting Tips": ["Name Tracing", "Fine Motor Skills"],
    "Teacher Resources": ["Name Tracing", "Handwriting", "Parenting Tips"],
    "Fine Motor Skills": ["Handwriting", "Parenting Tips"],
  };
  return map[category] || ["Name Tracing", "Handwriting"];
}

/* Serialize Mongoose docs for RSC (plain objects only) */
function serialize<T>(docs: T[]): T[] {
  return JSON.parse(JSON.stringify(docs));
}

function serializeOne<T>(doc: T | null): T | null {
  if (!doc) return null;
  return JSON.parse(JSON.stringify(doc));
}

/* ─── Published posts (all) ─── */

export interface BlogPostListItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
  featured: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export async function getPublishedBlogPosts(): Promise<BlogPostListItem[]> {
  try {
    await dbConnect();

    const posts = await BlogPost.find({ status: "published" })
      .select(
        "title slug description image category readTime featured publishedAt createdAt",
      )
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();

    return serialize(posts) as BlogPostListItem[];
  } catch (error) {
    console.error("[getPublishedBlogPosts] error:", error);
    return [];
  }
}

/* ─── Single published post by slug ─── */

export interface BlogPostDetail {
  _id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  category: string;
  author: string;
  readTime: string;
  featured: boolean;
  status: string;
  publishedAt: string | null;
  createdAt: string;
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  jsonLd?: string;
}

export async function getPublishedBlogPostBySlug(
  slug: string,
): Promise<BlogPostDetail | null> {
  try {
    await dbConnect();

    const post = await BlogPost.findOne({
      slug,
      status: "published",
    }).lean();

    return serializeOne(post) as BlogPostDetail | null;
  } catch (error) {
    console.error(`[getPublishedBlogPostBySlug] slug=${slug} error:`, error);
    return null;
  }
}

/* ─── Related posts (same category plus related) ─── */

export interface RelatedPostItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  readTime: string;
  publishedAt: string | null;
}

export async function getRelatedBlogPosts(
  slug: string,
  category: string,
  limit: number = 3,
): Promise<RelatedPostItem[]> {
  try {
    await dbConnect();

    const relatedCats = getRelatedCategories(category);

    const posts = await BlogPost.find({
      status: "published",
      slug: { $ne: slug },
      category: { $in: [category, ...relatedCats] },
    })
      .sort({ publishedAt: -1 })
      .limit(limit)
      .select("title slug description image category readTime publishedAt")
      .lean();

    return serialize(posts) as RelatedPostItem[];
  } catch (error) {
    console.error(`[getRelatedBlogPosts] slug=${slug} error:`, error);
    return [];
  }
}