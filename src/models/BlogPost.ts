// src/models/BlogPost.ts
import mongoose from "mongoose";

const CATEGORIES = [
  "Name Tracing",
  "Handwriting",
  "Parenting Tips",
  "Teacher Resources",
  "Fine Motor Skills",
] as const;

export type BlogCategory = (typeof CATEGORIES)[number];

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true, maxlength: 500 },
    content: { type: String, required: true },
    image: { type: String, default: "" },

    metaTitle: { type: String, default: "" },
    metaDescription: { type: String, default: "" },
    focusKeyword: { type: String, default: "" },
    jsonLd: { type: String, default: "" },

    category: {
      type: String,
      required: true,
      enum: CATEGORIES,
      index: true,
    },
    author: { type: String, default: "Custom Name Tracing" },

    readTime: { type: String, default: "3 min read" },
    featured: { type: Boolean, default: false, index: true },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    publishedAt: { type: Date, index: true },
  },
  {
    timestamps: true,
  },
);

// Hot lookup: published posts sorted by date
blogPostSchema.index({ status: 1, publishedAt: -1 });

// Related posts by category
blogPostSchema.index({ status: 1, category: 1, publishedAt: -1 });

const BlogPost =
  mongoose.models.BlogPost || mongoose.model("BlogPost", blogPostSchema);

export default BlogPost;