// src/app/api/admin/stats/route.ts
import { NextRequest, NextResponse } from "next/server";
import { verifyAdminOrApiKey } from "@/lib/api-key-auth";
import dbConnect from "@/lib/dbConnect";
import AnalyticsEvent from "@/models/AnalyticsEvent";

export async function GET(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();

    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);

    const [
      totalEvents,
      eventsToday,
      printClicks,
      printDialogs,
      previewRenders,
      pdfDownloads,
      emailSignups,
      recentEvents,
    ] = await Promise.all([
      AnalyticsEvent.countDocuments(),
      AnalyticsEvent.countDocuments({ createdAt: { $gte: startOfDay } }),
      AnalyticsEvent.countDocuments({ event: "print_clicked" }),
      AnalyticsEvent.countDocuments({ event: "print_dialog_opened" }),
      AnalyticsEvent.countDocuments({ event: "worksheet_preview_rendered" }),
      AnalyticsEvent.countDocuments({ event: "pdf_download" }),
      AnalyticsEvent.countDocuments({ event: "email_signup" }),
      AnalyticsEvent.find()
        .sort({ createdAt: -1 })
        .limit(10)
        .select("event path createdAt metadata")
        .lean(),
    ]);

    return NextResponse.json({
      totalEvents,
      eventsToday,
      printClicks,
      printDialogs,
      previewRenders,
      pdfDownloads,
      emailSignups,
      recentEvents: JSON.parse(JSON.stringify(recentEvents)),
    });
  } catch (error) {
    console.error("[api/admin/stats] error:", error);
    return NextResponse.json(
      { error: "Failed to load stats" },
      { status: 500 },
    );
  }
}