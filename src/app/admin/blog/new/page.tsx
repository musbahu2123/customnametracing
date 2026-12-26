// src/app/admin/blog/new/page.tsx
"use client";


import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RichTextEditor from "@/components/RichTextEditor";

const CATEGORIES = [
  "Name Tracing",
  "Handwriting",
  "Parenting Tips",
  "Teacher Resources",
  "Fine Motor Skills",
] as const;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 200);
}

export default function NewBlogPostPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("Name Tracing");
  const [readTime, setReadTime] = useState("3 min read");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [featured, setFeatured] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const selectedStatus = submitter?.value === "published" ? "published" : "draft";
    setError("");
    setIsSaving(true);

    try {
      const body = {
        title: title.trim(),
        slug: slug.trim() || undefined,
        description: description.trim(),
        content,
        image: image.trim() || undefined,
        category,
        readTime: readTime.trim() || undefined,
        metaTitle: metaTitle.trim() || undefined,
        metaDescription: metaDescription.trim() || undefined,
        focusKeyword: focusKeyword.trim() || undefined,
        featured,
        status: selectedStatus,
      };

      const res = await fetch("/api/admin/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (res.ok) {
        router.push(`/admin/blog/${data.id}`);
      } else {
        setError(data.error || "Failed to create post");
      }
    } catch {
      setError("Failed to create post");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin/blog"
            className="text-sm text-ink-soft hover:text-violet mb-1 inline-block"
          >
            Back to posts
          </Link>
          <h2 className="font-heading text-xl font-bold text-ink">
            New blog post
          </h2>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-card border-2 border-destructive/30 bg-destructive/10 px-4 py-3">
            <p className="text-sm text-destructive font-semibold">{error}</p>
          </div>
        )}

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
          <div className="min-w-0 space-y-6">
            <div className="rounded-card border-2 border-line bg-surface p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
                  placeholder="How to teach a child to write their name"
                  required
                  maxLength={200}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugTouched(true);
                  }}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm font-mono text-ink focus:outline-none focus:border-violet"
                  placeholder="how-to-teach-child-write-name"
                  maxLength={200}
                />
                <p className="text-xs text-ink-soft mt-1">
                  URL: /en/blog/{slug || "your-slug"}
                </p>
              </div>

            </div>

            <div className="rounded-card border-2 border-line bg-surface p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet resize-y"
                  placeholder="A short summary shown on the blog index and in search results."
                  required
                  maxLength={500}
                  rows={3}
                />
                <p className="text-xs text-ink-soft mt-1">
                  {description.length} / 500
                </p>
              </div>

            </div>

            <div className="rounded-card border-2 border-line bg-surface p-5 space-y-4">
              <h3 className="font-heading text-sm font-bold text-ink">
                SEO (optional)
              </h3>
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Meta title
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
                  placeholder="Defaults to post title"
                  maxLength={200}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Meta description
                </label>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet resize-y"
                  placeholder="Defaults to post description"
                  maxLength={500}
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Focus keyword
                </label>
                <input
                  type="text"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
                  placeholder="how to teach a child to write their name"
                  maxLength={100}
                />
              </div>
            </div>

            <div className="rounded-card border-2 border-line bg-surface p-5">
              <label className="block text-xs font-bold text-ink mb-2">
                Content
              </label>
              <RichTextEditor value={content} onChange={setContent} height={500} />
            </div>

          </div>
          <aside className="space-y-4 lg:sticky lg:top-20">
            <div className="rounded-card border-2 border-line bg-surface p-5 space-y-4">
              <div className="flex items-center gap-2">
                <input
                  id="featured"
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                />
                <label htmlFor="featured" className="text-sm text-ink">
                  Featured post
                </label>
              </div>

              <div className="flex flex-col gap-2">
                <button type="submit" name="intent" value="draft" disabled={isSaving}
                  className="rounded-pill border-2 border-line text-ink font-bold px-4 py-2.5 text-sm hover:bg-lilac disabled:opacity-50">
                  {isSaving ? "Saving..." : "Save draft"}
                </button>
                <button type="submit" name="intent" value="published" disabled={isSaving}
                  className="rounded-pill bg-violet text-white font-bold px-4 py-2.5 text-sm hover:bg-violet-hover disabled:opacity-50">
                  {isSaving ? "Saving..." : "Publish post"}
                </button>
                <Link href="/admin/blog" className="rounded-pill border-2 border-line text-ink font-bold px-4 py-2.5 text-sm text-center hover:bg-lilac">Cancel</Link>
              </div>
            </div>
            <div className="rounded-card border-2 border-line bg-surface p-5 space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-ink mb-1">
                    Read time
                  </label>
                  <input
                    type="text"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
                    placeholder="3 min read"
                    maxLength={50}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">
                  Featured image URL (optional)
                </label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
                  placeholder="/images/blog/your-image.jpg or https://..."
                  maxLength={500}
                />
              </div>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}