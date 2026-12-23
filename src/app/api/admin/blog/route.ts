// src/app/api/admin/blog/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminOrApiKey } from "@/lib/api-key-auth";
import dbConnect from "@/lib/dbConnect";
import BlogPost from "@/models/BlogPost";

const CATEGORIES = [
  "Name Tracing",
  "Handwriting",
  "Parenting Tips",
  "Teacher Resources",
  "Fine Motor Skills",
] as const;

const createSchema = z.object({
  title: z.string().trim().min(1).max(200),
  slug: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().min(1).max(500),
  content: z.string().min(1),
  image: z.string().max(500).optional(),
  metaTitle: z.string().max(200).optional(),
  metaDescription: z.string().max(500).optional(),
  focusKeyword: z.string().max(100).optional(),
  category: z.enum(CATEGORIES),
  author: z.string().max(100).optional(),
  readTime: z.string().max(50).optional(),
  featured: z.boolean().optional(),
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z.string().datetime().nullable().optional(),
});

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

/* ─── List all posts (drafts and published) ─── */

export async function GET(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const posts = await BlogPost.find()
      .sort({ createdAt: -1 })
      .select(
        "title slug description category status featured publishedAt createdAt updatedAt readTime",
      )
      .lean();

    return NextResponse.json(JSON.parse(JSON.stringify(posts)));
  } catch (error) {
    console.error("[api/admin/blog GET] error:", error);
    return NextResponse.json(
      { error: "Failed to load posts" },
      { status: 500 },
    );
  }
}

/* ─── Create a new post ─── */

export async function POST(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request, "blog.write");
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const data = parsed.data;
    let slug = (data.slug || slugify(data.title)) as string;
    if (!slug) slug = `post-${Date.now()}`;

    await dbConnect();

    // If slug collides, append a suffix. Try a few times.
    let exists = await BlogPost.exists({ slug });
    let attempt = 1;
    while (exists && attempt < 20) {
      slug = `${slugify(data.title || data.slug || "post")}-${attempt + 1}`;
      exists = await BlogPost.exists({ slug });
      attempt += 1;
    }
    if (exists) {
      return NextResponse.json(
        { error: "Could not generate a unique slug. Choose a different title." },
        { status: 409 },
      );
    }

    const doc = await BlogPost.create({
      title: data.title,
      slug,
      description: data.description,
      content: data.content,
      image: data.image ?? "",
      metaTitle: data.metaTitle ?? "",
      metaDescription: data.metaDescription ?? "",
      focusKeyword: data.focusKeyword ?? "",
      category: data.category,
      author: data.author ?? "Custom Name Tracing",
      readTime: data.readTime ?? "3 min read",
      featured: data.featured ?? false,
      status: data.status ?? "draft",
      publishedAt:
        data.status === "published"
          ? data.publishedAt
            ? new Date(data.publishedAt)
            : new Date()
          : data.publishedAt
            ? new Date(data.publishedAt)
            : null,
    });

    return NextResponse.json({
      id: String(doc._id),
      slug: doc.slug,
    });
  } catch (error) {
    console.error("[api/admin/blog POST] error:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 },
    );
  }
}