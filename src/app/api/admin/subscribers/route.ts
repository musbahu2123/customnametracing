// src/app/api/admin/subscribers/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminOrApiKey } from "@/lib/api-key-auth";
import dbConnect from "@/lib/dbConnect";
import Subscriber from "@/models/Subscriber";

export async function GET(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();

    const rawLimit = Number(request.nextUrl.searchParams.get("limit") ?? "100");
    const rawSkip = Number(request.nextUrl.searchParams.get("skip") ?? "0");
    const limit = Math.max(1, Math.min(500, Number.isFinite(rawLimit) ? rawLimit : 100));
    const skip = Math.max(0, Number.isFinite(rawSkip) ? rawSkip : 0);

    const [total, subscribers] = await Promise.all([
      Subscriber.countDocuments(),
      Subscriber.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select("email source locale createdAt")
        .lean(),
    ]);

    return NextResponse.json({
      total,
      subscribers: JSON.parse(JSON.stringify(subscribers)),
    });
  } catch (error) {
    console.error("[api/admin/subscribers] error:", error);
    return NextResponse.json(
      { error: "Failed to load subscribers" },
      { status: 500 },
    );
  }
}