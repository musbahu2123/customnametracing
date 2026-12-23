// src/app/[locale]/page.tsx
import type { Metadata } from "next";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import { getTranslations } from "next-intl/server";
import TracingGenerator from "@/components/TracingGenerator";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

  export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const canonicalUrl = `${SITE_URL}/${locale}`;

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(""),
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: canonicalUrl,
      siteName: "Custom Name Tracing",
      type: "website",
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });
  const tBadges = await getTranslations({ locale, namespace: "badges" });
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });

  const faqs = tFaq.raw("items") as { q: string; a: string }[];

  const softwareApplication = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Custom Name Tracing",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/${locale}`,
    description: tMeta("description"),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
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

      <section className="py-12 md:py-16 bg-paper">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-lilac border border-line px-3 py-1 text-xs font-semibold text-violet mb-4">
              {t("eyebrow")}
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-ink mb-4">
              {t("title")}
            </h1>
            <p className="text-lg text-ink-soft mb-3">{t("subtitle1")}</p>
            <p className="text-base text-ink-soft mb-6">{t("subtitle2")}</p>
          </div>

          <div id="generator" className="mt-8">
            <TracingGenerator />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs font-medium">
            <span className="rounded-full bg-lilac text-violet px-3 py-1.5">
              {tBadges("free")}
            </span>
            <span className="rounded-full bg-lilac text-violet px-3 py-1.5">
              {tBadges("noSignup")}
            </span>
            <span className="rounded-full bg-lilac text-violet px-3 py-1.5">
              {tBadges("instantPdf")}
            </span>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-ink text-center mb-8">
            {tFaq("title")}
          </h2>
          <div className="space-y-4">
            {faqs.map((f, i) => (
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
    </>
  );
}