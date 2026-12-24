// src/components/BlogSponsoredLinks.tsx
import { ExternalLink } from "lucide-react";
import { SPONSORED_SITES } from "@/config/sponsored-sites";

export default function BlogSponsoredLinks({ locale }: { locale: string }) {
  const entries = SPONSORED_SITES.map((site) => ({
    domain: site.domain,
    entry: site.entries[locale] ?? site.entries.en,
  })).filter((e) => e.entry);

  if (entries.length === 0) return null;

  return (
    <section
      aria-labelledby="sponsored-tools"
      className="overflow-hidden rounded-card border border-line bg-surface"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <h2
          id="sponsored-tools"
          className="text-xs font-bold uppercase tracking-wide text-ink-soft"
        >
          Sponsored tools
        </h2>
      </div>
      <div className="divide-y divide-line">
        {entries.map(({ domain, entry }) => (
          <a
            key={entry.url}
            href={entry.url}
            target="_blank"
            rel="noopener"
            className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-lilac"
          >
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5">
                <span className="truncate text-sm font-bold text-ink group-hover:text-violet transition-colors">
                  {entry.title}
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-ink-soft transition-colors group-hover:text-violet" />
              </span>
              <span className="mt-0.5 block text-xs font-medium leading-snug text-ink-soft">
                {entry.tagline}
              </span>
            </span>
            <span className="text-[10px] font-semibold text-ink-soft/60 shrink-0">
              {domain}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
