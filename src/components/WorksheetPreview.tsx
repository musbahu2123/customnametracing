// src/components/WorksheetPreview.tsx
"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties, RefObject } from "react";

interface WorksheetPreviewProps {
  html: string;
  iframeRef: RefObject<HTMLIFrameElement | null>;
  onBeforePrint?: () => void;
  onEdit?: (cells: string[]) => void;
  title?: string;
  className?: string;
  style?: CSSProperties;
}

export default function WorksheetPreview({
  html,
  iframeRef,
  onBeforePrint,
  onEdit,
  title = "Worksheet preview",
  className = "",
  style,
}: WorksheetPreviewProps) {
  const onBeforePrintRef = useRef(onBeforePrint);
  const onEditRef = useRef(onEdit);

  useEffect(() => {
    onBeforePrintRef.current = onBeforePrint;
  }, [onBeforePrint]);

  useEffect(() => {
    onEditRef.current = onEdit;
  }, [onEdit]);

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

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const iframe = iframeRef.current;
      if (!iframe || event.source !== iframe.contentWindow) return;
      const data = event.data;
      if (data && data.type === "worksheet-edit" && Array.isArray(data.cells)) {
        onEditRef.current?.(data.cells as string[]);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [iframeRef]);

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
