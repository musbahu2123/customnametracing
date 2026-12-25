// src/app/api/email/subscribe/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import dbConnect from "@/lib/dbConnect";
import Subscriber from "@/models/Subscriber";

const emailSchema = z.object({
  email: z.string().trim().max(254),
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX) return false;
  entry.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json({ ok: true }, { status: 202 });
  }

  const body = await request.json().catch(() => null);
  const parsed = emailSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid email" },
      { status: 400 },
    );
  }

  const email = parsed.data.email.toLowerCase();
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Invalid email" },
      { status: 400 },
    );
  }

  try {
    await dbConnect();
    await Subscriber.findOneAndUpdate(
      { email },
      { $setOnInsert: { email, source: "footer", locale: "en" } },
      { upsert: true, returnDocument: "after" },
    );
  } catch (error) {
    console.error("[api/email/subscribe] save error:", error);
    return NextResponse.json(
      { ok: false, error: "Could not save subscription" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}