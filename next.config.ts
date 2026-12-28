// next.config.ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { toolSlugs } from "./src/lib/toolSlugs";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const UMAMI_HOST =
  process.env.NEXT_PUBLIC_UMAMI_HOST || "https://analytics.moltcorporation.com";

// Permissive CSP for launch. Tighten (nonce-based script-src, drop
// unsafe-eval) 3 days before we go live. Tightening items tracked in
// the pre-launch checklist.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${UMAMI_HOST} https://cdn.tiny.cloud https://js.stripe.com`,
      "style-src 'self' 'unsafe-inline' https://cdn.tiny.cloud",
      "font-src 'self' data: https://cdn.tiny.cloud",
      "img-src 'self' data: blob: https:",
      `connect-src 'self' ${UMAMI_HOST} https://api.buttondown.email https://api.stripe.com`,
      "frame-src 'self' https://js.stripe.com https://checkout.stripe.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    instantInsights: {
      validationLevel: "manual-warning",
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      ...["/for-teachers", "/en/for-teachers"].map((source) => ({
        source,
        destination: "/en/printable-name-tracing",
        permanent: true,
      })),
      ...Object.entries(toolSlugs).flatMap(([slug, translations]) =>
        [
          { source: `/${slug}`, destination: `/en/${slug}`, permanent: true },
          ...Object.entries(translations).flatMap(([locale, localized]) => [
            { source: `/${locale}/${slug}`, destination: `/${locale}/${localized}`, permanent: true },
            { source: `/${localized}`, destination: `/${locale}/${localized}`, permanent: true },
            ...["en", "pt", "es", "de"].filter((other) => other !== locale).map((other) => ({
              source: `/${other}/${localized}`,
              destination: `/${other}/${translations[other] || slug}`,
              permanent: true,
            })),
          ]),
        ],
      ),
      ...["pt", "es", "de"].flatMap((locale) => [
        ...["about", "privacy"].map((page) => ({
          source: `/${locale}/${page}`,
          destination: `/en/${page}`,
          permanent: true,
        })),
        {
          source: `/${locale}/terms`,
          destination: "/en/terms",
          permanent: true,
        },
        {
          source: `/${locale}/blog`,
          destination: "/en/blog",
          permanent: true,
        },
        {
          source: `/${locale}/blog/:slug`,
          destination: "/en/blog/:slug",
          permanent: true,
        },
      ]),
      {
        source: "/",
        destination: "/en",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: Object.entries(toolSlugs).flatMap(([slug, translations]) =>
        Object.entries(translations).map(([locale, localized]) => ({
          source: `/${locale}/${localized}`,
          destination: `/${locale}/${slug}`,
        })),
      ),
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
