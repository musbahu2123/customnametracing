import { toolPath } from "@/lib/toolSlugs";
// src/app/[locale]/preschool-name-tracing/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import { getCommonContent, getToolContent } from "@/lib/toolContent";
import TracingGenerator from "@/components/TracingGenerator";
import ToolGrid from "@/components/ToolGrid";

export const instant = false;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const content = getToolContent("preschool-name-tracing", locale);
  const canonicalUrl = `${SITE_URL}${toolPath(locale, "preschool-name-tracing")}`;

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates("preschool-name-tracing"),
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonicalUrl,
      siteName: "Custom Name Tracing",
      type: "website",
    },
  };
}

export default async function PreschoolNameTracingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getToolContent("preschool-name-tracing", locale);
  const canonicalUrl = `${SITE_URL}${toolPath(locale, "preschool-name-tracing")}`;

  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: content.h1,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: canonicalUrl,
    description: content.metaDescription,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbList = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/${locale}` },
      { "@type": "ListItem", position: 2, name: content.h1, item: canonicalUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplication) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPage) }}
      />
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
            <span>{content.h1}</span>
          </nav>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-ink mb-3">
            {content.h1}
          </h1>
          <p className="text-lg text-ink-soft mb-6">{content.intro}</p>
          <TracingGenerator
            mode="name"
            initialName=""
            defaultStyle="print"
            defaultInk="dotted"
            defaultLineStyle="standard"
            defaultRows={4}
          />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink text-center mb-8">
            {getCommonContent(locale).faqHeading}
          </h2>
          <div className="space-y-4">
            {content.faqs.map((f, i) => (
              <details
                key={i}
                className="rounded-card border-2 border-line bg-surface overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-bold text-ink hover:bg-lilac transition-colors">
                  {f.q}
                </summary>
                <p className="px-5 pb-4 text-ink-soft leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-lilac">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink text-center mb-8">
            {getCommonContent(locale).moreHeading}
          </h2>
          <ToolGrid current="preschool-name-tracing" locale={locale} />
        </div>
      </section>
    </>
  );
}
