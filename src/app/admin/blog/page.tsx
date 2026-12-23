// src/app/admin/blog/page.tsx
"use client";


import { useEffect, useState } from "react";
import Link from "next/link";

interface PostRow {
  _id: string;
  title: string;
  slug: string;
  category: string;
  status: "draft" | "published";
  featured: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  readTime: string;
}

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/blog");
      if (res.ok) {
        setPosts(await res.json());
      } else {
        setError("Failed to load posts");
      }
    } catch {
      setError("Failed to load posts");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    const confirmed = window.confirm(
      `Delete "${title}"? This cannot be undone.`,
    );
    if (!confirmed) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/blog/${id}`, { method: "DELETE" });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p._id !== id));
      } else {
        setError("Failed to delete post");
      }
    } catch {
      setError("Failed to delete post");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading text-xl font-bold text-ink">Blog posts</h2>
          <p className="text-sm text-ink-soft">
            Create, edit, publish, and delete blog posts.
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors"
        >
          New post
        </Link>
      </div>

      {error && (
        <div className="rounded-card border-2 border-destructive/30 bg-destructive/10 px-4 py-3">
          <p className="text-sm text-destructive font-semibold">{error}</p>
        </div>
      )}

      <div className="rounded-card border-2 border-line bg-surface overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center text-ink-soft">Loading...</div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-ink-soft mb-4">No blog posts yet.</p>
            <Link
              href="/admin/blog/new"
              className="inline-block rounded-pill bg-violet text-white font-bold px-4 py-2 text-sm hover:bg-violet-hover transition-colors"
            >
              Create your first post
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-lilac border-b-2 border-line">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Title
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Category
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 font-semibold text-ink">
                    Date
                  </th>
                  <th className="text-right px-4 py-3 font-semibold text-ink">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr
                    key={p._id}
                    className="border-b border-line last:border-b-0"
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-ink">{p.title}</div>
                      <div className="text-xs text-ink-soft font-mono">
                        /{p.slug}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-soft">
                      {p.category}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          "inline-block rounded-full px-2 py-0.5 text-xs font-semibold " +
                          (p.status === "published"
                            ? "bg-lilac text-violet"
                            : "bg-paper text-ink-soft border border-line")
                        }
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-ink-soft">
                      {p.publishedAt
                        ? new Date(p.publishedAt).toLocaleDateString()
                        : new Date(p.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-3">
                        <Link
                          href={`/admin/blog/${p._id}`}
                          className="text-xs font-semibold text-violet hover:underline"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(p._id, p.title)}
                          disabled={deletingId === p._id}
                          className="text-xs font-semibold text-destructive hover:underline disabled:opacity-50"
                        >
                          {deletingId === p._id ? "Deleting..." : "Delete"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}