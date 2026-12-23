// src/components/LocaleSwitcher.tsx
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { track } from "@/lib/analytics";

const LOCALES = [
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "es", label: "Español" },
  { code: "de", label: "Deutsch" },
] as const;

export default function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  const switchTo = (newLocale: string) => {
    if (newLocale === currentLocale) return;

    // Path format is /<locale>/<rest> or /<locale>. Replace segment 1.
    const segments = pathname.split("/");
    segments[1] = newLocale;
    const newPath = segments.join("/");

    track("locale_switch", {
      metadata: { from: currentLocale, to: newLocale },
    });

    router.replace(newPath);
  };

  return (
    <select
      value={currentLocale}
      onChange={(e) => switchTo(e.target.value)}
      aria-label="Language"
      className="rounded-lg border-2 border-line bg-surface px-2 py-1 text-xs font-semibold text-ink cursor-pointer hover:border-violet focus:outline-none focus:border-violet"
    >
      {LOCALES.map((l) => (
        <option key={l.code} value={l.code}>
          {l.label}
        </option>
      ))}
    </select>
  );
}