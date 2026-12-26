// src/app/admin/blog/[id]/page.tsx
"use client";


import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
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

interface PostData {
  _id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string;
  category: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  featured: boolean;
  status: "draft" | "published";
  publishedAt: string | null;
}

export default function EditBlogPostPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("Name Tracing");
  const [readTime, setReadTime] = useState("3 min read");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/admin/blog/${id}`);
        if (res.ok) {
          const data: PostData = await res.json();
          setTitle(data.title);
          setSlug(data.slug);
          setDescription(data.description);
          setCategory(data.category);
          setReadTime(data.readTime || "3 min read");
          setImage(data.image || "");
          setContent(data.content);
          setMetaTitle(data.metaTitle || "");
          setMetaDescription(data.metaDescription || "");
          setFocusKeyword(data.focusKeyword || "");
          setFeatured(data.featured || false);
          setStatus(data.status);
          setPublishedAt(data.publishedAt);
        } else if (res.status === 404) {
          setNotFound(true);
        } else {
          setError("Failed to load post");
        }
      } catch {
        setError("Failed to load post");
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchPost();
  }, [id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const selectedStatus = submitter?.value === "published" ? "published" : submitter?.value === "draft" ? "draft" : status;
    setError("");
    setSaved(false);
    setIsSaving(true);

    try {
      const body = {
        title: title.trim(),
        slug: slug.trim(),
        description: description.trim(),
        content,
        image: image.trim(),
        category,
        readTime: readTime.trim(),
        metaTitle: metaTitle.trim(),
        metaDescription: metaDescription.trim(),
        focusKeyword: focusKeyword.trim(),
        featured,
        status: selectedStatus,
      };

      const res = await fetch(`/api/admin/blog/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus(selectedStatus);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      } else {
        setError(data.error || "Failed to save");
      }
    } catch {
      setError("Failed to save");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete "${title}"? This cannot be undone.`,
    );
    if (!confirmed) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.push("/admin/blog");
      } else {
        setError("Failed to delete");
        setIsDeleting(false);
      }
    } catch {
      setError("Failed to delete");
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <div className="text-ink-soft">Loading post...</div>;
  }

  if (notFound) {
    return (
      <div className="rounded-card border-2 border-line bg-surface p-8 max-w-lg">
        <h2 className="font-heading text-xl font-bold text-ink mb-2">
          Post not found
        </h2>
        <p className="text-ink-soft mb-4">
          This post no longer exists or the ID is invalid.
        </p>
        <Link
          href="/admin/blog"
          className="rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors"
        >
          Back to posts
        </Link>
      </div>
    );
  }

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
            Edit post
          </h2>
        </div>
        {status === "published" && slug && (
          <Link
            href={`/en/blog/${slug}`}
            target="_blank"
            className="text-sm text-violet hover:underline font-semibold"
          >
            View public page
          </Link>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {error && (
          <div className="rounded-card border-2 border-destructive/30 bg-destructive/10 px-4 py-3">
            <p className="text-sm text-destructive font-semibold">{error}</p>
          </div>
        )}
        {saved && (
          <div className="rounded-card border-2 border-line bg-lilac px-4 py-3">
            <p className="text-sm text-violet font-semibold">Saved.</p>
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
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm text-ink focus:outline-none focus:border-violet"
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
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  className="w-full rounded-lg border-2 border-line px-3 py-2 text-sm font-mono text-ink focus:outline-none focus:border-violet"
                  required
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

              {publishedAt && <p className="text-xs text-ink-soft">Published on {new Date(publishedAt).toLocaleString()}</p>}
              <div className="flex flex-col gap-2">
                {status === "published" && <button type="submit" name="intent" value="published" disabled={isSaving} className="rounded-pill bg-violet text-white font-bold px-4 py-2.5 text-sm hover:bg-violet-hover disabled:opacity-50">{isSaving ? "Saving..." : "Save changes"}</button>}
                <button type="submit" name="intent" value="draft" disabled={isSaving}
                  className="rounded-pill border-2 border-line text-ink font-bold px-4 py-2.5 text-sm hover:bg-lilac disabled:opacity-50">
                  {isSaving ? "Saving..." : "Save draft"}
                </button>
                {status !== "published" && <button type="submit" name="intent" value="published" disabled={isSaving}
                  className="rounded-pill bg-violet text-white font-bold px-4 py-2.5 text-sm hover:bg-violet-hover disabled:opacity-50">
                  {isSaving ? "Saving..." : "Publish post"}
                </button>}
                <Link href="/admin/blog" className="rounded-pill border-2 border-line text-ink font-bold px-4 py-2.5 text-sm text-center hover:bg-lilac">Cancel</Link>
                <button type="button" onClick={handleDelete} disabled={isDeleting}
                  className="rounded-pill border-2 border-destructive/30 text-destructive font-bold px-4 py-2.5 text-sm hover:bg-destructive/10 disabled:opacity-50">
                  {isDeleting ? "Deleting..." : "Delete post"}
                </button>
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