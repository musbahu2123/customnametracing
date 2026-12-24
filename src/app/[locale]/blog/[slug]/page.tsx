// src/app/[locale]/blog/[slug]/page.tsx
import type { Metadata } from "next";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPublishedBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/lib/blogPosts";
import { processContent } from "@/lib/blogToc";
import BlogSponsoredLinks from "@/components/BlogSponsoredLinks";

export const instant = false;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  const canonicalUrl = `${SITE_URL}/${locale}/blog/${post.slug}`;
  const title = post.metaTitle || post.title;
  const description = post.metaDescription || post.description;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(`blog/${post.slug}`),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Custom Name Tracing",
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      images: post.image ? [{ url: post.image }] : undefined,
    },
  };
}

function formatDate(iso: string | null, locale: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const related = await getRelatedBlogPosts(slug, post.category, 3);
  const canonicalUrl = `${SITE_URL}/${locale}/blog/${post.slug}`;
  const date = formatDate(post.publishedAt ?? post.createdAt, locale);
  const { html, toc } = processContent(post.content);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: post.image || undefined,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.publishedAt ?? post.createdAt,
    author: {
      "@type": "Organization",
      name: post.author || "Custom Name Tracing",
    },
    publisher: {
      "@type": "Organization",
      name: "Custom Name Tracing",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/${locale}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
      />

      <section className="py-8 md:py-12">
        <div className="max-w-6xl mx-auto px-4 grid gap-8 lg:grid-cols-[240px_minmax(0,1fr)]">
          {/* Sidebar: table of contents + sponsored tools */}
          <aside className="order-2 lg:order-1">
            <div className="space-y-6 lg:sticky lg:top-24">
              {toc.length > 0 && (
                <div className="hidden lg:block">
                  <p className="mb-4 text-xs font-bold uppercase tracking-wide text-ink-soft">
                    On this page
                  </p>
                  <nav aria-label="Table of contents">
                    <ul className="space-y-2 border-l border-line pl-4 text-sm font-semibold text-ink-soft">
                      {toc.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className={`block py-0.5 hover:text-violet transition-colors ${
                              item.level === 3 ? "pl-3 text-xs" : ""
                            }`}
                          >
                            {item.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              )}
              <BlogSponsoredLinks locale={locale} />
            </div>
          </aside>

          {/* Main article */}
          <div className="order-1 lg:order-2 min-w-0">
            <nav className="text-sm text-ink-soft mb-6">
              <Link href={`/${locale}`} className="hover:text-violet">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href={`/${locale}/blog`} className="hover:text-violet">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span className="text-ink">{post.title}</span>
            </nav>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-semibold text-violet bg-lilac rounded-full px-2 py-0.5">
                {post.category}
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-ink mb-4 leading-tight">
              {post.title}
            </h1>

            <p className="text-lg text-ink-soft mb-6">{post.description}</p>

            <div className="flex items-center gap-2 text-sm text-ink-soft pb-6 border-b-2 border-line">
              <span>{post.readTime}</span>
              {date && (
                <>
                  <span aria-hidden="true">•</span>
                  <span>{date}</span>
                </>
              )}
            </div>

            {post.image && (
              <div className="rounded-card overflow-hidden border-2 border-line mt-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt=""
                  className="w-full h-auto"
                  loading="eager"
                />
              </div>
            )}

            {/*
              Content is rendered from the admin TinyMCE editor and comes only
              through blog.write scope. It is trusted HTML. Never expose this
              page or its content endpoint to unauthenticated users.
            */}
            <article
              className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-ink prose-headings:scroll-mt-24 prose-p:text-ink-soft prose-li:text-ink-soft prose-strong:text-ink prose-a:text-violet prose-a:no-underline hover:prose-a:underline prose-blockquote:border-violet prose-blockquote:text-ink-soft"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 md:py-16 bg-lilac">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink text-center mb-8">
              Related posts
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r._id}
                  href={`/${locale}/blog/${r.slug}`}
                  className="group block rounded-card border-2 border-line bg-surface p-5 hover:border-violet hover:shadow-sm transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-violet bg-lilac rounded-full px-2 py-0.5">
                      {r.category}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink mb-1 group-hover:text-violet transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed line-clamp-3">
                    {r.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Link
            href={`/${locale}/blog`}
            className="text-violet hover:underline font-semibold text-sm"
          >
            Back to all posts
          </Link>
        </div>
      </section>
    </>
  );
}
