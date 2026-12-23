// src/components/ModeTabs.tsx
"use client";

import type { Mode } from "@/lib/renderWorksheet";

interface ModeTabsProps {
  value: Mode;
  onChange: (mode: Mode) => void;
  modes?: readonly Mode[];
  className?: string;
}

const LABELS: Record<Mode, string> = {
  name: "Name",
  letters: "Letters A-Z",
  numbers: "Numbers 0-9",
  words: "Words",
  "sight-words": "Sight words",
};

const DEFAULT_MODES: readonly Mode[] = ["name", "letters", "numbers"];

export default function ModeTabs({
  value,
  onChange,
  modes = DEFAULT_MODES,
  className = "",
}: ModeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Worksheet type"
      className={`inline-flex rounded-pill border-2 border-line bg-lilac p-1 ${className}`}
    >
      {modes.map((mode) => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(mode)}
            className={
              "px-4 py-2 rounded-pill text-sm font-bold transition-colors " +
              (active
                ? "bg-white text-violet shadow-sm"
                : "text-ink-soft hover:text-ink")
            }
          >
            {LABELS[mode]}
          </button>
        );
      })}
    </div>
  );
}