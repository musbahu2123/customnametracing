// src/app/api/pdf/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  renderWorksheetHtml,
  type WorksheetConfig,
} from "@/lib/renderWorksheet";
import { embedFonts } from "@/lib/embed-fonts";
import { generatePdfFromHtml } from "@/lib/pdf-from-html";

// Soft in-memory rate limit. Not a security boundary: each Vercel lambda
// has its own map and the map resets on cold start. Same pattern as
// /api/events and /api/email/subscribe.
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
  sheetTitle: z.string().max(80).optional(),
});

function filenameFor(config: WorksheetConfig): string {
  const safe = config.text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  switch (config.mode) {
    case "name":
      return safe ? `name-tracing-${safe}.pdf` : "name-tracing.pdf";
    case "letters":
      return "letter-tracing.pdf";
    case "numbers":
      return "number-tracing.pdf";
    case "words":
      return safe ? `word-tracing-${safe}.pdf` : "word-tracing.pdf";
    case "sight-words":
      return safe ? `sight-words-tracing-${safe}.pdf` : "sight-words-tracing.pdf";
  }
}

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

    const config = parsed.data as WorksheetConfig;
    const html = embedFonts(renderWorksheetHtml(config));
    const { buffer, pageCount } = await generatePdfFromHtml(html, config.paper);

    const headers = new Headers();
    headers.set("Content-Type", "application/pdf");
    headers.set(
      "Content-Disposition",
      `attachment; filename="${filenameFor(config)}"`,
    );
    headers.set("X-Worksheet-Pages", String(pageCount));

    const bytes = new Uint8Array(buffer);
    return new NextResponse(bytes, { status: 200, headers });
  } catch (error) {
    console.error("[api/pdf] error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to generate PDF" },
      { status: 500 },
    );
  }
}