// src/app/api/events/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import dbConnect from "@/lib/dbConnect";
import AnalyticsEvent from "@/models/AnalyticsEvent";



// Client can only fire these. Server-only events (purchase) are created
// directly from the webhook handler, never through this endpoint.
const CLIENT_EVENT_NAMES = [
  "worksheet_preview_rendered",
  "print_clicked",
  "print_dialog_opened",
  "bulk_attempt",
  "checkout_start",
  "email_signup",
  "pin_share",
  "locale_switch",
] as const;

const eventSchema = z.object({
  event: z.enum(CLIENT_EVENT_NAMES),
  path: z.string().min(1).max(500),
  locale: z.string().max(10).optional(),
  sessionId: z.string().max(64).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

// Soft in-memory rate limit. Not a security boundary: each Vercel lambda
// has its own map, and the map resets on cold start. Its job is to stop
// a stuck client from hammering the endpoint during a dev session.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 30;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (!checkRateLimit(ip)) {
      // Return 202 so the client does not retry. Rate limit is silent.
      return NextResponse.json({ ok: true }, { status: 202 });
    }

    const body = await request.json();
    const parsed = eventSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid event payload" },
        { status: 400 },
      );
    }

    await dbConnect();

    await AnalyticsEvent.create({
      event: parsed.data.event,
      path: parsed.data.path,
      locale: parsed.data.locale || "en",
      sessionId: parsed.data.sessionId || "anonymous",
      source: "client",
      metadata: parsed.data.metadata || {},
      userAgent: request.headers.get("user-agent") || "",
      referrer: request.headers.get("referer") || "",
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/events] error:", error);
    // Never surface tracking errors to the user. Always 202.
    return NextResponse.json({ ok: true }, { status: 202 });
  }
}