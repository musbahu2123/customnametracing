// src/components/PrintButton.tsx
"use client";

import type { RefObject } from "react";
import { track } from "@/lib/analytics";

interface PrintButtonProps {
  iframeRef: RefObject<HTMLIFrameElement | null>;
  metadata?: Record<string, unknown>;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export default function PrintButton({
  iframeRef,
  metadata = {},
  label = "Print worksheet",
  disabled = false,
  className = "",
}: PrintButtonProps) {
  const handleClick = () => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const win = iframe.contentWindow;
    if (!win) return;

    track("print_clicked", { metadata });

    try {
      // Focus first so Safari's print dialog targets the iframe, not the
      // parent tab. Without focus Safari sometimes prints the parent page.
      win.focus();
      win.print();
    } catch (err) {
      console.error("[PrintButton] print failed:", err);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className={
        "w-full rounded-pill bg-violet text-white font-bold py-3 " +
        "hover:bg-violet-hover transition-colors " +
        "disabled:opacity-50 disabled:cursor-not-allowed " +
        className
      }
    >
      {label}
    </button>
  );
}