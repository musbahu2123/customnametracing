// src/components/SiteHeader.tsx
"use client";

import { toolPath } from "@/lib/toolSlugs";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import LocaleSwitcher from "@/components/LocaleSwitcher";

interface SiteHeaderProps {
  locale: string;
}

const NAV_ITEMS = [
  { key: "home", path: "" },
  { key: "nameTracing", path: "/name-tracing" },
  { key: "letterTracing", path: "/letter-tracing" },
  { key: "numberTracing", path: "/number-tracing" },
  { key: "blog", path: "/blog" },
  { key: "about", path: "/about" },
] as const;

export default function SiteHeader({ locale }: SiteHeaderProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => {
    const full = path === "/blog" || path === "/about" ? `/en${path}` : path ? toolPath(locale, path.slice(1)) : `/${locale}`;
    if (path === "") return pathname === full;
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-line bg-paper/95 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 md:gap-4">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2 font-heading font-extrabold text-ink text-sm sm:text-lg shrink min-w-0"
        >
          <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
            <rect width="32" height="32" rx="7" fill="#0d9488" />
            <text
              x="16"
              y="22"
              fontFamily="Arial, sans-serif"
              fontSize="17"
              fontWeight="800"
              fill="#ffffff"
              textAnchor="middle"
            >
              N
            </text>
          </svg>
          <span className="inline text-sm sm:text-lg whitespace-nowrap">Custom Name Tracing</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.key}
                href={item.path === "/blog" || item.path === "/about" ? `/en${item.path}` : item.path ? toolPath(locale, item.path.slice(1)) : `/${locale}`}
                className={
                  "px-3 py-2 rounded-lg text-sm font-semibold transition-colors " +
                  (active
                    ? "bg-lilac text-violet"
                    : "text-ink-soft hover:text-ink hover:bg-lilac")
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <LocaleSwitcher />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-ink hover:bg-lilac shrink-0"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t-2 border-line bg-paper px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.key}
                href={item.path === "/blog" || item.path === "/about" ? `/en${item.path}` : item.path ? toolPath(locale, item.path.slice(1)) : `/${locale}`}
                onClick={() => setOpen(false)}
                className={
                  "block px-3 py-2 rounded-lg text-sm font-semibold " +
                  (active
                    ? "bg-lilac text-violet"
                    : "text-ink-soft hover:text-ink hover:bg-lilac")
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
          <div className="pt-2">
            <LocaleSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
