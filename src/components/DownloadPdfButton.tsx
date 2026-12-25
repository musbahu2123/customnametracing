// src/components/DownloadPdfButton.tsx
"use client";

import { useState } from "react";
import type { WorksheetConfig } from "@/lib/renderWorksheet";
import { track } from "@/lib/analytics";

interface DownloadPdfButtonProps {
  config: WorksheetConfig;
  label: string;
  className?: string;
}

type State = "idle" | "loading" | "error" | "rate-limited";

export default function DownloadPdfButton({
  config,
  label,
  className = "",
}: DownloadPdfButtonProps) {
  const [state, setState] = useState<State>("idle");

  const handleClick = async () => {
    if (state === "loading") return;
    setState("loading");
    try {
      const res = await fetch("/api/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      if (res.status === 429) {
        setState("rate-limited");
        return;
      }
      if (!res.ok) {
        setState("error");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "worksheet.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      track("pdf_download", {
        metadata: {
          paper: config.paper,
          mode: config.mode,
          style: config.style,
          ink: config.ink,
          rows: config.rows,
          nameLength: config.text.length,
        },
      });
      setState("idle");
    } catch (error) {
      console.error("[DownloadPdfButton] download failed:", error);
      setState("error");
    }
  };

  const text =
    state === "loading"
      ? "Preparing..."
      : state === "rate-limited"
        ? "Too many requests, try again later"
        : state === "error"
          ? "Try again"
          : label;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state === "loading"}
      className={
        "w-full rounded-pill bg-violet text-white font-bold py-3 " +
        "hover:bg-violet-hover transition-colors " +
        "disabled:opacity-50 disabled:cursor-not-allowed " +
        className
      }
    >
      {text}
    </button>
  );
}