// src/app/api/admin/blog/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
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

const updateSchema = z.object({
  title: z.string().trim().min(1).max(200).optional(),
  slug: z.string().trim().min(1).max(200).optional(),
  description: z.string().trim().min(1).max(500).optional(),
  content: z.string().min(1).optional(),
  image: z.string().max(500).optional(),
  metaTitle: z.string().max(200).optional(),
  metaDescription: z.string().max(500).optional(),
  focusKeyword: z.string().max(100).optional(),
  category: z.enum(CATEGORIES).optional(),
  author: z.string().max(100).optional(),
  readTime: z.string().max(50).optional(),
  featured: z.boolean().optional(),
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z.string().datetime().nullable().optional(),
});

function isValidId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

/* ─── Get one post ─── */

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    await dbConnect();
    const post = await BlogPost.findById(id).lean();
    if (!post) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json(JSON.parse(JSON.stringify(post)));
  } catch (error) {
    console.error("[api/admin/blog/[id] GET] error:", error);
    return NextResponse.json(
      { error: "Failed to load post" },
      { status: 500 },
    );
  }
}

/* ─── Update a post ─── */

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await verifyAdminOrApiKey(request, "blog.write");
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = updateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    await dbConnect();
    const existing = await BlogPost.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Slug uniqueness check if changing slug
    if (parsed.data.slug && parsed.data.slug !== existing.slug) {
      const collision = await BlogPost.exists({
        slug: parsed.data.slug,
        _id: { $ne: existing._id },
      });
      if (collision) {
        return NextResponse.json(
          { error: "Slug already in use" },
          { status: 409 },
        );
      }
    }

    const updates: Record<string, unknown> = { ...parsed.data };

    // If publishing and publishedAt is currently null, set to now.
    if (
      parsed.data.status === "published" &&
      !parsed.data.publishedAt &&
      !existing.publishedAt
    ) {
      updates.publishedAt = new Date();
    }

    // Convert explicit publishedAt string to Date
    if (typeof parsed.data.publishedAt === "string") {
      updates.publishedAt = new Date(parsed.data.publishedAt);
    }

    const updated = await BlogPost.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true },
    ).lean();

    return NextResponse.json({
      id: String(updated!._id),
      slug: updated!.slug,
    });
  } catch (error) {
    console.error("[api/admin/blog/[id] PATCH] error:", error);
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 },
    );
  }
}

/* ─── Delete a post ─── */

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await verifyAdminOrApiKey(request, "blog.write");
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    await dbConnect();
    const result = await BlogPost.deleteOne({ _id: id });
    if (result.deletedCount === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/blog/[id] DELETE] error:", error);
    return NextResponse.json(
      { error: "Failed to delete post" },
      { status: 500 },
    );
  }
}