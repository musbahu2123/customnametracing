// src/app/[locale]/about/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import { getAboutContent, getToolCards } from "@/lib/toolContent";
import {
  ArrowRight,
  Baby,
  CheckCircle,
  CircleDot,
  ExternalLink,
  Feather,
  FileText,
  Hash,
  Layers,
  List,
  Paintbrush,
  PenLine,
  Printer,
  Ruler,
  School,
  Sparkles,
  Type,
  Zap,
} from "lucide-react";

export const instant = false;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

const TOOL_ICONS: Record<string, typeof PenLine> = {
  "name-tracing": PenLine,
  "letter-tracing": Type,
  "number-tracing": Hash,
  "cursive-name-tracing": Feather,
  "dotted-name-tracing": CircleDot,
  "name-tracing-with-lines": Ruler,
  "preschool-name-tracing": Baby,
  "kindergarten-name-tracing": School,
  "printable-name-tracing": Printer,
};

const FEATURE_ICONS = [Layers, Paintbrush, Ruler, FileText, List, Zap];

interface FeaturedBadge {
  name: string;
  url: string;
  src?: string;
}

const FEATURED_ON: FeaturedBadge[] = [
  // { name: "Directory Name", url: "https://example.com/your-listing", src: "https://example.com/badge.png" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getAboutContent("en");
  const canonicalUrl = `${SITE_URL}/${locale}/about`;

  return {
    title: content.heroTitle,
    description: content.heroSubtitle,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates("about"),
    },
    openGraph: {
      title: content.heroTitle,
      description: content.heroSubtitle,
      url: canonicalUrl,
      siteName: "Custom Name Tracing",
      type: "website",
    },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getAboutContent("en");
  const tools = getToolCards("en");

  return (
    <>
      {/* Hero */}
      <section className="bg-paper border-b border-line">
        <div className="max-w-5xl mx-auto px-4 py-16 md:py-20 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-lilac border border-line px-3 py-1 text-xs font-semibold text-violet mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {content.heroEyebrow}
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-ink mb-4">
            {content.heroTitle}
          </h1>
          <p className="text-lg text-ink-soft max-w-2xl mx-auto mb-8">
            {content.heroSubtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Link
              href={`/${locale}/name-tracing`}
              className="inline-flex items-center gap-2 rounded-pill bg-violet text-white font-bold px-6 py-3 hover:bg-violet-hover transition-colors"
            >
              {content.ctaPrimary} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={`/${locale}/letter-tracing`}
              className="inline-flex items-center gap-2 rounded-pill border-2 border-line bg-surface text-ink font-bold px-6 py-3 hover:border-violet transition-colors"
            >
              {content.ctaSecondary}
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-ink-soft">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-violet" />
              {content.trustFree}
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-violet" />
              {content.trustNoSignup}
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-violet" />
              {content.trustPrint}
            </span>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-extrabold text-ink mb-3">
              {content.toolsHeading}
            </h2>
            <p className="text-ink-soft max-w-xl mx-auto">
              {content.toolsSubtitle}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const Icon = TOOL_ICONS[tool.slug] ?? PenLine;
              return (
                <Link
                  key={tool.slug}
                  href={`/${locale}/${tool.slug}`}
                  className="group rounded-card border-2 border-line bg-surface p-5 hover:border-violet hover:shadow-sm transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-lilac flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-violet" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-ink mb-1 group-hover:text-violet transition-colors">
                    {tool.label}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {tool.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Customization features */}
      <section className="py-16 md:py-20 bg-lilac border-y border-line">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-extrabold text-ink mb-3">
              {content.featuresHeading}
            </h2>
            <p className="text-ink-soft max-w-xl mx-auto">
              {content.featuresSubtitle}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.features.map((feature, i) => {
              const Icon = FEATURE_ICONS[i] ?? Sparkles;
              return (
                <div
                  key={feature.title}
                  className="rounded-card border-2 border-line bg-surface p-5"
                >
                  <div className="w-10 h-10 rounded-lg bg-lilac flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-violet" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-ink mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-heading text-3xl font-extrabold text-ink text-center mb-12">
            {content.howHeading}
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {content.steps.map((item) => (
              <div key={item.step}>
                <div className="w-10 h-10 bg-violet text-white rounded-full flex items-center justify-center font-bold text-lg mb-3">
                  {item.step}
                </div>
                <h3 className="font-heading font-bold text-ink mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-card border-2 border-line bg-surface p-8 md:p-12">
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink mb-6">
              {content.whyHeading}
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {content.whyUs.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-violet flex-shrink-0 mt-0.5" />
                  <p className="text-ink-soft leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured on */}
      {FEATURED_ON.length > 0 && (
        <section className="py-16 md:py-20 bg-lilac border-y border-line">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-8">
              {content.featuredHeading}
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-4">
              {FEATURED_ON.map((badge) => (
                <a
                  key={badge.name}
                  href={badge.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-line bg-surface hover:border-violet transition-colors"
                  aria-label={badge.name}
                >
                  {badge.src ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={badge.src}
                      alt={badge.name}
                      className="h-8 w-auto object-contain"
                    />
                  ) : (
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      <ExternalLink className="w-3.5 h-3.5" />
                      {badge.name}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-ink mb-4">
            {content.ctaHeading}
          </h2>
          <p className="text-ink-soft mb-8 max-w-xl mx-auto">
            {content.ctaSubtitle}
          </p>
          <Link
            href={`/${locale}/name-tracing`}
            className="inline-flex items-center gap-2 rounded-pill bg-violet text-white font-bold px-8 py-3.5 hover:bg-violet-hover transition-colors"
          >
            {content.ctaButton} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
