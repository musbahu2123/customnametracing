// src/components/LineStylePicker.tsx
"use client";

import type { LineStyle } from "@/lib/renderWorksheet";

interface LineStylePickerProps {
  value: LineStyle;
  onChange: (style: LineStyle) => void;
  styles?: readonly LineStyle[];
  className?: string;
}

const LABELS: Record<LineStyle, string> = {
  standard: "Standard",
  "wide-ruled": "Wide-Ruled",
  "narrow-ruled": "Narrow-Ruled",
  "blue-red-blue": "Blue-Red-Blue",
  "sky-grass-worm": "Sky-Grass-Worm",
};

const DEFAULT_LINE_STYLES: readonly LineStyle[] = [
  "standard",
  "wide-ruled",
  "narrow-ruled",
  "blue-red-blue",
  "sky-grass-worm",
];

export default function LineStylePicker({
  value,
  onChange,
  styles = DEFAULT_LINE_STYLES,
  className = "",
}: LineStylePickerProps) {
  return (
    <div
      role="tablist"
      aria-label="Guideline style"
      className={`inline-flex rounded-pill border-2 border-line bg-lilac p-1 ${className}`}
    >
      {styles.map((lineStyle) => {
        const active = value === lineStyle;
        return (
          <button
            key={lineStyle}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(lineStyle)}
            className={
              "px-4 py-2 rounded-pill text-sm font-bold transition-colors " +
              (active
                ? "bg-white text-violet shadow-sm"
                : "text-ink-soft hover:text-ink")
            }
          >
            {LABELS[lineStyle]}
          </button>
        );
      })}
    </div>
  );
}