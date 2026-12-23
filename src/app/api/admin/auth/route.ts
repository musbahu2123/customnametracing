// src/app/api/admin/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, verifyAdminSession } from "@/lib/admin-session";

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

function getIp(request: NextRequest): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function GET() {
  const result = await verifyAdminSession();
  return NextResponse.json({
    authenticated: result.isAdmin,
    email: result.isAdmin ? result.email ?? null : null,
  });
}

export async function POST(request: NextRequest) {
  const ip = getIp(request);

  if (!checkRateLimit(ip)) {
    console.warn("[api/admin/auth] rate limit hit from", ip);
    return NextResponse.json(
      { error: "Too many attempts. Try again later." },
      { status: 429 },
    );
  }

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";

    const adminEmail = process.env.ADMIN_EMAIL || "";
    const adminPassword = process.env.ADMIN_PASSWORD || "";

    if (!adminEmail || !adminPassword) {
      console.error("[api/admin/auth] ADMIN_EMAIL or ADMIN_PASSWORD not set");
      return NextResponse.json(
        { error: "Admin not configured" },
        { status: 500 },
      );
    }

    const emailOk =
      email.length > 0 && email.toLowerCase() === adminEmail.toLowerCase();
    const passwordOk = password.length > 0 && password === adminPassword;

    if (!emailOk || !passwordOk) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 },
      );
    }

    const session = await getAdminSession();
    session.isAdmin = true;
    session.email = email.toLowerCase();
    await session.save();

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/auth] login error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await getAdminSession();
    session.destroy();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/auth] logout error:", error);
    return NextResponse.json({ ok: true });
  }
}