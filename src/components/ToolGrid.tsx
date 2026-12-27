// src/components/ToolGrid.tsx
import Link from "next/link";
import { getToolCards } from "@/lib/toolContent";
import { toolPath } from "@/lib/toolSlugs";

interface ToolGridProps {
  current?: string;
  locale: string;
  className?: string;
}

export default function ToolGrid({
  current,
  locale,
  className = "",
}: ToolGridProps) {
  const items = getToolCards(locale).filter((tool) => tool.slug !== current);

  return (
    <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {items.map((tool) => (
        <Link
          key={tool.slug}
          href={toolPath(locale, tool.slug)}
          className="group rounded-card border-2 border-line bg-surface p-5 hover:border-violet hover:shadow-sm transition-colors"
        >
          <h3 className="font-heading text-lg font-bold text-ink mb-1 group-hover:text-violet transition-colors">
            {tool.label}
          </h3>
          <p className="text-sm text-ink-soft">{tool.description}</p>
        </Link>
      ))}
    </div>
  );
}
