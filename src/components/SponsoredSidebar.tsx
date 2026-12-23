// src/components/SponsoredSidebar.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { useLocale } from "next-intl";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { SPONSORED_SITES, type SponsoredEntry } from "@/config/sponsored-sites";

interface ActiveSite {
  id: string;
  domain: string;
  entry: SponsoredEntry;
}

const DISMISS_KEY = "sponsored_sidebar_dismissed";
const SHOW_DELAY_MS = 1500;
const FLIP_INTERVAL_MS = 8000;

export default function SponsoredSidebar() {
  const locale = useLocale();
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  const sites = useMemo<ActiveSite[]>(() => {
    const result: ActiveSite[] = [];
    for (const site of SPONSORED_SITES) {
      const entry = site.entries[locale] ?? site.entries.en;
      if (entry) {
        result.push({ id: site.id, domain: site.domain, entry });
      }
    }
    return result;
  }, [locale]);

  useEffect(() => {
    if (sites.length === 0) return;
    if (typeof window === "undefined") return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sites]);

  useEffect(() => {
    if (!visible || sites.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % sites.length);
    }, FLIP_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [visible, sites]);

  if (!visible || sites.length === 0) return null;

  const total = sites.length;
  const current = sites[index % total];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);
  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // sessionStorage unavailable; the widget just reappears next load
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 w-72 animate-in slide-in-from-right">
      <div className="rounded-card border-2 border-line bg-surface shadow-lg overflow-hidden">
        <div className="flex items-center justify-between bg-lilac px-3 py-2 border-b border-line">
          <span className="text-xs font-bold text-violet uppercase tracking-wide">
            {current.entry.badge}
          </span>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss sponsored card"
            className="text-ink-soft hover:text-ink transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-4">
          <h3 className="font-heading font-bold text-ink mb-1">
            {current.entry.title}
          </h3>
          <p className="text-sm text-ink-soft mb-3">{current.entry.tagline}</p>
          <a
            href={current.entry.url}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-pill bg-violet text-white text-sm font-bold px-4 py-2 hover:bg-violet-hover transition-colors"
          >
            {current.entry.cta}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex items-center justify-between border-t border-line px-3 py-2">
          <span className="text-xs text-ink-soft truncate">{current.domain}</span>
          {total > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous sponsor"
                className="p-1 rounded-lg text-ink-soft hover:bg-lilac hover:text-ink transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="flex items-center gap-1">
                {Array.from({ length: total }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      "h-1.5 w-1.5 rounded-full " +
                      (i === index % total ? "bg-violet" : "bg-line")
                    }
                  />
                ))}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next sponsor"
                className="p-1 rounded-lg text-ink-soft hover:bg-lilac hover:text-ink transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
