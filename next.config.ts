// next.config.ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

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
      {
        source: "/",
        destination: "/en",
        permanent: true,
      },
    ];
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