// src/components/WorksheetPreview.tsx
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, RefObject } from "react";

interface WorksheetPreviewProps {
  html: string;
  iframeRef: RefObject<HTMLIFrameElement | null>;
  onBeforePrint?: () => void;
  title?: string;
  className?: string;
  style?: CSSProperties;
}

export default function WorksheetPreview({
  html,
  iframeRef,
  onBeforePrint,
  title = "Worksheet preview",
  className = "",
  style,
}: WorksheetPreviewProps) {
  const onBeforePrintRef = useRef(onBeforePrint);

  useEffect(() => {
    onBeforePrintRef.current = onBeforePrint;
  }, [onBeforePrint]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const attach = () => {
      try {
        const win = iframe.contentWindow;
        if (!win) return;
        win.addEventListener("beforeprint", () => {
          onBeforePrintRef.current?.();
        });
      } catch {
        // cross-origin or not ready; retry on load
      }
    };

    attach();
    iframe.addEventListener("load", attach);

    return () => {
      iframe.removeEventListener("load", attach);
    };
  }, [iframeRef, html]);

  return (
    <iframe
      ref={iframeRef}
      srcDoc={html}
      title={title}
      style={style}
      className={`w-full ${className}`}
    />
  );
}