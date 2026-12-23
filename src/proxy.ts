// src/proxy.ts
// Next.js 16 renamed Middleware to Proxy. The file convention is proxy.ts.
// Docs: https://nextjs.org/docs/app/getting-started/proxy
// next-intl: https://next-intl.dev/docs/routing/setup
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Excludes:
  // 1. /api/*      route handlers (OG image, bulk PDF, admin, Stripe webhook)
  // 2. /admin/*    the CMS, English only, no locale prefix
  // 3. /_next/*    Next internals
  // 4. /_vercel/*  Vercel internals
  // 5. any path containing a dot (favicon.ico, robots.txt, sitemap.xml, fonts, images)
  // 6. root / is excluded because .+ requires at least one character after "/",
  //    so next.config.ts handles / with a true 301 to /en.
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).+)"],
};