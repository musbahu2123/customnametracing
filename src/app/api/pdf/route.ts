// src/app/api/pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  renderWorksheetHtml,
  type WorksheetConfig,
} from "@/lib/renderWorksheet";
import { generatePdfFromHtml } from "@/lib/pdf-from-html";

// Soft in-memory rate limit. Not a security boundary: each Vercel lambda
// has its own map and the map resets on cold start. Same pattern as
// /api/events and /api/email/subscribe. Stops one client from hammering
// a Chromium-launching endpoint.
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

const sectionLabelsSchema = z.object({
  look: z.string().min(1).max(40),
  trace: z.string().min(1).max(40),
  write: z.string().min(1).max(40),
});

const configSchema = z.object({
  text: z.string().max(200),
  mode: z.enum(["name", "letters", "numbers", "words", "sight-words"]),
  style: z.enum(["print", "cursive", "dnealian"]),
  ink: z.enum(["dotted", "outline", "faded", "solid", "blank"]),
  lineStyle: z.enum([
    "standard",
    "blue-red-blue",
    "sky-grass-worm",
    "wide-ruled",
    "narrow-ruled",
  ]),
  rows: z.number().int().min(1).max(40),
  referenceRows: z.number().int().min(0).max(40),
  blankRows: z.number().int().min(0).max(40),
  paper: z.enum(["A4", "Letter"]),
  watermark: z.boolean(),
  fontSize: z.enum(["small", "medium", "large"]).optional(),
  showGuides: z.boolean().optional(),
  columns: z.number().int().min(1).max(6).optional(),
  repeat: z.number().int().min(1).max(5).optional(),
  letterCase: z.enum(["upper", "lower", "pairs"]).optional(),
  locale: z.string().max(10).optional(),
  titleSuffix: z.string().max(120).optional(),
  sectionLabels: sectionLabelsSchema.optional(),
});

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests" },
      { status: 429 },
    );
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = configSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid worksheet configuration" },
        { status: 400 },
      );
    }

    if (!process.env.NEXT_PUBLIC_SITE_URL) {
      console.warn(
        "[api/pdf] NEXT_PUBLIC_SITE_URL is not set; worksheet fonts may fall back in the PDF.",
      );
    }

    const config = parsed.data as WorksheetConfig;
    const html = renderWorksheetHtml(config);
    const { buffer, pageCount } = await generatePdfFromHtml(html, config.paper);

    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition", 'attachment; filename="worksheet.pdf"');
    headers.set("X-Worksheet-Pages", String(pageCount));

    return new NextResponse(buffer, { status: 200, headers });
  } catch (error) {
    console.error("[api/pdf] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}