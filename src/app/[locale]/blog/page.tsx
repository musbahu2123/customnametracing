// src/app/[locale]/blog/page.tsx
import type { Metadata } from "next";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import Link from "next/link";
import ToolGrid from "@/components/ToolGrid";
import { blogArtworkUrl } from "@/lib/blogArtwork";
import {
  getPublishedBlogPosts,
  type BlogPostListItem,
} from "@/lib/blogPosts";

export const instant = false;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const canonicalUrl = `${SITE_URL}/${locale}/blog`;
  const title = "Blog - Name Tracing Tips, Guides, and Worksheets";
  const description =
    "Guides on teaching children to write their name. Handwriting tips, fine motor activities, cursive vs print, and free worksheets for parents and teachers.";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates("blog"),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Custom Name Tracing",
      type: "website",
    },
  };
}

function formatDate(iso: string | null, locale: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(locale, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function PostCard({
  post,
  locale,
}: {
  post: BlogPostListItem;
  locale: string;
}) {
  const date = formatDate(post.publishedAt ?? post.createdAt, locale);
  const href = `/${locale}/blog/${post.slug}`;

  return (
    <Link
      href={href}
      className="group block rounded-card border-2 border-line bg-surface overflow-hidden hover:border-violet hover:shadow-sm transition-colors"
    >
      <div className="aspect-[16/9] bg-lilac overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.image || blogArtworkUrl(post.slug)}
            alt=""
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
            loading="lazy"
          />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-semibold text-violet bg-lilac rounded-full px-2 py-0.5">
            {post.category}
          </span>
          {post.featured && (
            <span className="text-xs font-semibold text-rose bg-paper rounded-full px-2 py-0.5">
              Featured
            </span>
          )}
        </div>
        <h2 className="font-heading text-lg font-bold text-ink mb-2 group-hover:text-violet transition-colors">
          {post.title}
        </h2>
        <p className="text-sm text-ink-soft leading-relaxed mb-3 line-clamp-3">
          {post.description}
        </p>
        <div className="text-xs text-ink-soft flex items-center gap-2">
          <span>{post.readTime}</span>
          {date && (
            <>
              <span aria-hidden="true">•</span>
              <span>{date}</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const posts = await getPublishedBlogPosts();
  const canonicalUrl = `${SITE_URL}/${locale}/blog`;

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
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbList) }}
      />

      <section className="py-8 md:py-12 bg-paper">
        <div className="max-w-5xl mx-auto px-4">
          <nav className="text-sm text-ink-soft mb-4">
            <Link href={`/${locale}`} className="hover:text-violet">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Blog</span>
          </nav>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-ink mb-3">
            Blog
          </h1>
          <p className="text-lg text-ink-soft max-w-2xl">
            Guides and tips on teaching children to write their name. Handwriting
            strategies, fine motor activities, cursive vs print, and classroom
            resources.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          {posts.length === 0 ? (
            <div className="rounded-card border-2 border-line bg-surface p-12 text-center max-w-2xl mx-auto">
              <h2 className="font-heading text-xl font-bold text-ink mb-2">
                Coming soon
              </h2>
              <p className="text-ink-soft mb-6">
                We are writing guides on teaching children to write their name,
                choosing the right style, and classroom resources. Check back
                soon.
              </p>
              <Link
                href={`/${locale}/name-tracing`}
                className="inline-block rounded-pill bg-violet text-white font-bold px-6 py-2.5 hover:bg-violet-hover transition-colors"
              >
                Try the name tracing generator
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-12 md:py-16 bg-lilac">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink text-center mb-8">
            Tracing worksheets
          </h2>
          <ToolGrid locale={locale} />
        </div>
      </section>
    </>
  );
}