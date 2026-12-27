// src/lib/i18n-helpers.ts
import { routing } from "@/i18n/routing";
import { toolPath, toolSlugs } from "@/lib/toolSlugs";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

export function getLanguageAlternates(path: string): Record<string, string> {
  const cleanPath = path.replace(/^\/+/, "").replace(/\/+$/, "");
  const alternates: Record<string, string> = {};
  for (const locale of routing.locales) {
    alternates[locale] = toolSlugs[cleanPath]
      ? `${SITE_URL}${toolPath(locale, cleanPath)}`
      : cleanPath
      ? `${SITE_URL}/${locale}/${cleanPath}`
      : `${SITE_URL}/${locale}`;
  }
  return alternates;
}
