// src/lib/analytics.ts
"use client";

import type { EventName } from "@/models/AnalyticsEvent";

// Client-side event names. Does not include "purchase" which is server-only.
type ClientEventName = Exclude<EventName, "purchase">;

interface TrackOptions {
  metadata?: Record<string, unknown>;
}

declare global {
  interface Window {
    umami?: {
      track: (
        event: string | ((props: Record<string, unknown>) => Record<string, unknown>),
        data?: Record<string, unknown>,
      ) => void;
    };
  }
}

const SESSION_KEY = "cnt_session_id";

function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    // sessionStorage blocked (private mode in some browsers)
    return "anonymous";
  }
}

function detectLocale(pathname: string): string {
  const seg = pathname.split("/")[1];
  if (seg === "en" || seg === "pt-BR" || seg === "es") return seg;
  return "en";
}

export function track(
  event: ClientEventName,
  options: TrackOptions = {},
): void {
  if (typeof window === "undefined") return;

  // 1. Fire to Umami if the script is loaded. Do not await.
  try {
    window.umami?.track(event, options.metadata);
  } catch {
    // Umami not loaded, or tracker threw. Continue to our own endpoint.
  }

  // 2. Fire to our own endpoint. This is the durable record that the
  //    admin dashboard reads. Umami is a nice-to-have external view;
  //    this is the source of truth for our internal metrics.
  try {
    const payload = {
      event,
      path: window.location.pathname,
      locale: detectLocale(window.location.pathname),
      sessionId: getSessionId(),
      metadata: options.metadata || {},
    };
    const body = JSON.stringify(payload);

    // For events that fire right as the user navigates away or the tab
    // closes (beforeprint, page hide), sendBeacon is more reliable than
    // fetch because the browser keeps the request alive after unload.
    const useBeacon =
      event === "print_dialog_opened" &&
      typeof navigator !== "undefined" &&
      typeof navigator.sendBeacon === "function";

    if (useBeacon) {
      navigator.sendBeacon(
        "/api/events",
        new Blob([body], { type: "application/json" }),
      );
    } else {
      fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Tracking must never break the UI.
  }
}