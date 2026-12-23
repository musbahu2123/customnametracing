// src/app/[locale]/privacy/page.tsx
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
  const canonicalUrl = `${SITE_URL}/${locale}/privacy`;
  const title = "Privacy Policy - Custom Name Tracing";
  const description =
    "How Custom Name Tracing handles data. We do not store the names you type. No accounts, no selling data.";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates("privacy"),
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

export default async function PrivacyPage({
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
            <span>Privacy</span>
          </nav>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-ink mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-ink-soft">Last updated: December 2026</p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-8">
          <div>
            <p className="text-ink-soft leading-relaxed">
              Custom Name Tracing (&quot;we&quot;, &quot;us&quot;) makes free
              name tracing worksheets. This policy explains what data we handle
              and what we do not.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              The short version
            </h2>
            <ul className="space-y-2 text-ink-soft leading-relaxed">
              <li>
                <strong className="text-ink">
                  We do not store the names you type.
                </strong>{" "}
                Names stay in your browser and never reach our server.
              </li>
              <li>
                <strong className="text-ink">
                  We do not require an account.
                </strong>{" "}
                There is no signup to use the generator.
              </li>
              <li>
                <strong className="text-ink">We do not sell your data.</strong>{" "}
                Not to advertisers, not to anyone.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              What we do collect
            </h2>
            <p className="text-ink-soft leading-relaxed mb-3">
              When you use the site, we record anonymous usage events to
              understand which pages are useful and where the tool is failing.
              Each event records:
            </p>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>The page you visited (such as /en/name-tracing)</li>
              <li>What you did (such as clicked print or changed style)</li>
              <li>
                Non-identifying configuration (such as rows=6, style=print)
              </li>
              <li>
                A random session ID stored in your browser sessionStorage,
                cleared when you close the tab
              </li>
              <li>Your browser user agent and referrer URL</li>
              <li>
                An approximate IP address (used only for rate limiting, not
                stored)
              </li>
            </ul>
            <p className="text-ink-soft leading-relaxed mt-3">
              We do not record the names you type, the text of your worksheets,
              or any personal information.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Cookies and browser storage
            </h2>
            <p className="text-ink-soft leading-relaxed mb-3">
              We use two pieces of browser storage:
            </p>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>
                <code className="text-sm bg-lilac px-1.5 py-0.5 rounded">
                  NEXT_LOCALE
                </code>{" "}
                cookie: remembers your language choice (en, pt, or es).
              </li>
              <li>
                <code className="text-sm bg-lilac px-1.5 py-0.5 rounded">
                  cnt_session_id
                </code>{" "}
                in sessionStorage: a random ID used for analytics. Cleared when
                you close the tab.
              </li>
            </ul>
            <p className="text-ink-soft leading-relaxed mt-3">
              We do not use advertising cookies or third-party tracking cookies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Analytics
            </h2>
            <p className="text-ink-soft leading-relaxed mb-3">
              We use Umami, a privacy-friendly analytics tool that does not
              fingerprint users or track them across sites. When Umami is
              enabled, it records aggregate page views.
            </p>
            <p className="text-ink-soft leading-relaxed">
              We also record our own analytics events (see &quot;What we do
              collect&quot; above) to track feature usage internally.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Third parties
            </h2>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>
                <strong className="text-ink">Hosting:</strong> Vercel hosts the
                site. Vercel logs requests for security and reliability.
              </li>
              <li>
                <strong className="text-ink">Database:</strong> MongoDB Atlas
                stores anonymous analytics events.
              </li>
              <li>
                <strong className="text-ink">Email:</strong> if you subscribe to
                our newsletter (when available), your email is stored with our
                email provider.
              </li>
              <li>
                <strong className="text-ink">Payments:</strong> if you purchase
                the Teacher Plan (when available), Stripe processes the payment.
                We never see your full card details.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Your rights
            </h2>
            <p className="text-ink-soft leading-relaxed mb-3">You can:</p>
            <ul className="space-y-2 text-ink-soft leading-relaxed list-disc pl-6">
              <li>
                Ask what data we have about you (email{" "}
                <a
                  href="mailto:hello@customnametracing.com"
                  className="text-violet hover:underline"
                >
                  hello@customnametracing.com
                </a>
                )
              </li>
              <li>Ask us to delete your data</li>
              <li>
                Opt out of analytics by enabling &quot;Do Not Track&quot; in
                your browser or using an ad blocker
              </li>
            </ul>
            <p className="text-ink-soft leading-relaxed mt-3">
              Because we do not have user accounts, we usually cannot identify
              you in our data. Most data requests will result in &quot;we have
              no record that identifies you.&quot;
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Children&apos;s privacy
            </h2>
            <p className="text-ink-soft leading-relaxed">
              We do not knowingly collect data from children under 13. The site
              is intended for parents and teachers. If you believe a child has
              provided us personal information, contact us and we will delete
              it.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl font-extrabold text-ink mb-3">
              Changes
            </h2>
            <p className="text-ink-soft leading-relaxed">
              If this policy changes, we will update the &quot;Last
              updated&quot; date at the top. Significant changes will be
              announced on the homepage.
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