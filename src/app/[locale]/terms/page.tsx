// src/app/[locale]/terms/page.tsx
import type { Metadata } from "next";
import { getLanguageAlternates } from "@/lib/i18n-helpers";
import Link from "next/link";

export const instant = false;

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const canonicalUrl = `${SITE_URL}/${locale}/terms`;
  const title = "Terms of Service - Custom Name Tracing";
  const description =
    "Terms of Service for Custom Name Tracing. Free to use for personal, classroom, and commercial purposes.";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates("terms"),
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

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <section className="py-8 md:py-12 bg-paper">
        <div className="max-w-3xl mx-auto px-4">
          <nav className="text-sm text-ink-soft mb-4">
            <Link href={`/${locale}`} className="hover:text-violet">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span>Terms</span>
          </nav>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-ink mb-2">
            Terms of Service
          </h1>
          <p className="text-sm text-ink-soft">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div>
            <p className="text-ink-soft leading-relaxed">
              By using Custom Name Tracing (the &quot;Service&quot;), you agree
              to these terms.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Free to use
            </h2>
            <p className="text-ink-soft leading-relaxed">
              The Service is free for personal, classroom, and commercial use.
              You can generate as many worksheets as you like and use them
              however you like.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              What you can do
            </h2>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>
                Generate worksheets for your own children, students, or clients.
              </li>
              <li>Print them, share them, and post them publicly.</li>
              <li>
                Include them in teaching materials, therapy materials, or
                workbooks you sell (as long as you are not redistributing the
                generator itself).
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              What you cannot do
            </h2>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>
                Reverse-engineer, scrape, or copy the generator or the
                worksheets it produces at scale to build a competing service.
              </li>
              <li>Use the Service to send spam, malware, or illegal content.</li>
              <li>
                Interfere with the Service or attempt unauthorized access.
              </li>
              <li>Resell or sublicense access to the Service itself.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Your worksheets
            </h2>
            <p className="text-ink-soft leading-relaxed">
              You own the worksheets you generate. We do not claim any right to
              them. Because we never see the names you type, we cannot claim or
              use them anyway.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              No warranty
            </h2>
            <p className="text-ink-soft leading-relaxed">
              The Service is provided &quot;as is&quot; without warranty of any
              kind, express or implied. We do not guarantee that worksheets will
              print correctly on every printer, that the site will be available
              at all times, or that it will meet your specific needs.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Limitation of liability
            </h2>
            <p className="text-ink-soft leading-relaxed">
              To the maximum extent permitted by law, Custom Name Tracing is not
              liable for any indirect, incidental, or consequential damages
              arising from your use of the Service. Our total liability is
              limited to what you paid us (which, for the free service, is
              zero).
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Changes to the Service or these terms
            </h2>
            <p className="text-ink-soft leading-relaxed">
              We may update the Service or these terms at any time. When we
              change the terms, we update the &quot;Last updated&quot; date at
              the top. Continued use of the Service after a change means you
              accept the new terms.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Governing law
            </h2>
            <p className="text-ink-soft leading-relaxed">
              These terms are governed by the laws of the jurisdiction where the
              site operator is located, without regard to conflict-of-law
              principles.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Contact
            </h2>
            <p className="text-ink-soft leading-relaxed">
              Questions? Email{" "}
              <a
                href="mailto:hello@customnametracing.com"
                className="text-violet hover:underline"
              >
                hello@customnametracing.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}