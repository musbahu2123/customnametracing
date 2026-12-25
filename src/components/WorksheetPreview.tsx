// src/components/WorksheetPreview.tsx
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, RefObject } from "react";
import { useTranslations } from "next-intl";

interface WorksheetPreviewProps {
  html: string;
  iframeRef: RefObject<HTMLIFrameElement | null>;
  onBeforePrint?: () => void;
  onEdit?: (cells: string[]) => void;
  title?: string;
  className?: string;
  style?: CSSProperties;
}

const ZOOM_MIN = 0.5;
const ZOOM_MAX = 3;
const ZOOM_STEP = 0.25;

export default function WorksheetPreview({
  html,
  iframeRef,
  onBeforePrint,
  onEdit,
  title = "Worksheet preview",
  className = "",
  style,
}: WorksheetPreviewProps) {
  const t = useTranslations("generator");
  const onBeforePrintRef = useRef(onBeforePrint);
  const onEditRef = useRef(onEdit);
  const currentPageRef = useRef(1);
  const userZoomRef = useRef(1);

  const [pageCount, setPageCount] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [userZoom, setUserZoom] = useState(1);

  useEffect(() => {
    onBeforePrintRef.current = onBeforePrint;
  }, [onBeforePrint]);

  useEffect(() => {
    onEditRef.current = onEdit;
  }, [onEdit]);

  // Keep refs in sync so the iframe "load" listener can post the latest
  // values without re-attaching on every state change.
  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    userZoomRef.current = userZoom;
  }, [userZoom]);

  // Clamp currentPage when new html arrives (optimistic against last
  // known page count; reconciled when the iframe posts the new count).
  useEffect(() => {
    setCurrentPage((p) => Math.min(Math.max(1, p), pageCount));
  }, [html, pageCount]);

  const postToIframe = useCallback(
    (message: Record<string, unknown>) => {
      const iframe = iframeRef.current;
      if (!iframe) return;
      try {
        iframe.contentWindow?.postMessage(message, "*");
      } catch {
        // iframe not ready; next load will re-post
      }
    },
    [iframeRef],
  );

  // After html changes, push current page + zoom into the iframe once
  // it has loaded (the renderer also posts worksheet-pages on load).
  useEffect(() => {
    postToIframe({ type: "worksheet-set-page", page: currentPage });
  }, [html, currentPage, postToIframe]);

  useEffect(() => {
    postToIframe({ type: "worksheet-set-zoom", zoom: userZoom });
  }, [html, userZoom, postToIframe]);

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

    // On every iframe load (new srcDoc), re-post the current page and
    // zoom so the newly loaded document lands on the right page even if
    // the parent's state-change effects fired before the iframe loaded.
    const onLoad = () => {
      attach();
      postToIframe({
        type: "worksheet-set-page",
        page: currentPageRef.current,
      });
      postToIframe({
        type: "worksheet-set-zoom",
        zoom: userZoomRef.current,
      });
    };

    attach();
    iframe.addEventListener("load", onLoad);

    return () => {
      iframe.removeEventListener("load", onLoad);
    };
  }, [iframeRef, postToIframe]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const iframe = iframeRef.current;
      if (!iframe || event.source !== iframe.contentWindow) return;
      const data = event.data;
      if (!data || typeof data !== "object") return;

      if (data.type === "worksheet-edit" && Array.isArray(data.cells)) {
        onEditRef.current?.(data.cells as string[]);
      }
      if (
        data.type === "worksheet-pages" &&
        typeof data.pageCount === "number"
      ) {
        const next = Math.max(1, data.pageCount);
        setPageCount(next);
        setCurrentPage((p) => Math.min(Math.max(1, p), next));
      }
      if (
        data.type === "worksheet-page-changed" &&
        typeof data.page === "number"
      ) {
        setCurrentPage(Math.max(1, data.page));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [iframeRef]);

  const goPrev = () => {
    setCurrentPage((p) => Math.max(1, p - 1));
  };
  const goNext = () => {
    setCurrentPage((p) => Math.min(pageCount, p + 1));
  };
  const zoomIn = () => {
    setUserZoom((z) =>
      Math.min(ZOOM_MAX, Math.round((z + ZOOM_STEP) * 100) / 100),
    );
  };
  const zoomOut = () => {
    setUserZoom((z) =>
      Math.max(ZOOM_MIN, Math.round((z - ZOOM_STEP) * 100) / 100),
    );
  };
  const zoomFit = () => {
    setUserZoom(1);
  };

  return (
    <>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-pill border-2 border-line bg-lilac p-1">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentPage <= 1}
            className={
              "px-3 py-1.5 rounded-pill text-sm font-bold transition-colors " +
              (currentPage <= 1
                ? "text-ink-soft opacity-50 cursor-not-allowed"
                : "bg-white text-violet shadow-sm")
            }
            aria-label={t("pagePrev")}
          >
            {t("pagePrev")}
          </button>
          <span className="px-3 py-1.5 text-sm font-bold text-ink">
            {t("pageOf", { current: currentPage, total: pageCount })}
          </span>
          <button
            type="button"
            onClick={goNext}
            disabled={currentPage >= pageCount}
            className={
              "px-3 py-1.5 rounded-pill text-sm font-bold transition-colors " +
              (currentPage >= pageCount
                ? "text-ink-soft opacity-50 cursor-not-allowed"
                : "bg-white text-violet shadow-sm")
            }
            aria-label={t("pageNext")}
          >
            {t("pageNext")}
          </button>
        </div>

        <div className="inline-flex rounded-pill border-2 border-line bg-lilac p-1">
          <button
            type="button"
            onClick={zoomFit}
            className={
              "px-3 py-1.5 rounded-pill text-sm font-bold transition-colors " +
              (userZoom === 1
                ? "bg-white text-violet shadow-sm"
                : "text-ink-soft hover:text-ink")
            }
          >
            {t("zoomFit")}
          </button>
          <button
            type="button"
            onClick={zoomOut}
            disabled={userZoom <= ZOOM_MIN}
            className={
              "px-3 py-1.5 rounded-pill text-sm font-bold transition-colors " +
              (userZoom <= ZOOM_MIN
                ? "text-ink-soft opacity-50 cursor-not-allowed"
                : "text-ink-soft hover:text-ink")
            }
          >
            {t("zoomOut")}
          </button>
          <button
            type="button"
            onClick={zoomIn}
            disabled={userZoom >= ZOOM_MAX}
            className={
              "px-3 py-1.5 rounded-pill text-sm font-bold transition-colors " +
              (userZoom >= ZOOM_MAX
                ? "text-ink-soft opacity-50 cursor-not-allowed"
                : "text-ink-soft hover:text-ink")
            }
          >
            {t("zoomIn")}
          </button>
        </div>
      </div>

      <iframe
        ref={iframeRef}
        srcDoc={html}
        title={title}
        style={style}
        className={`w-full ${className}`}
      />
    </>
  );
}