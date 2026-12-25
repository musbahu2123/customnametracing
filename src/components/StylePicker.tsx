// src/components/StylePicker.tsx
"use client";

import type { Style } from "@/lib/renderWorksheet";

interface StylePickerProps {
  value: Style;
  onChange: (style: Style) => void;
  styles?: readonly Style[];
  className?: string;
}

const LABELS: Record<Style, string> = {
  print: "Print",
  cursive: "Cursive",
  dnealian: "Foundation",
};

const DEFAULT_STYLES: readonly Style[] = ["print", "cursive", "dnealian"];

export default function StylePicker({
  value,
  onChange,
  styles = DEFAULT_STYLES,
  className = "",
}: StylePickerProps) {
  return (
    <div
      role="tablist"
      aria-label="Letter style"
      className={`inline-flex rounded-pill border-2 border-line bg-lilac p-1 ${className}`}
    >
      {styles.map((style) => {
        const active = value === style;
        return (
          <button
            key={style}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(style)}
            className={
              "px-4 py-2 rounded-pill text-sm font-bold transition-colors " +
              (active
                ? "bg-white text-violet shadow-sm"
                : "text-ink-soft hover:text-ink")
            }
          >
            {LABELS[style]}
          </button>
        );
      })}
    </div>
  );
}