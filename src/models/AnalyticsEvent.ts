// src/models/AnalyticsEvent.ts
import mongoose from "mongoose";

const EVENT_NAMES = [
  "worksheet_preview_rendered",
  "print_clicked",
  "print_dialog_opened",
  "bulk_attempt",
  "checkout_start",
  "purchase",
  "email_signup",
  "pin_share",
  "locale_switch",
] as const;

export type EventName = (typeof EVENT_NAMES)[number];

const analyticsEventSchema = new mongoose.Schema(
  {
    event: {
      type: String,
      required: true,
      enum: EVENT_NAMES,
      index: true,
    },
    path: {
      type: String,
      required: true,
      maxlength: 500,
    },
    locale: {
      type: String,
      default: "en",
      maxlength: 10,
    },
    sessionId: {
      type: String,
      default: "anonymous",
      index: true,
      maxlength: 64,
    },
    source: {
      type: String,
      enum: ["client", "server"],
      default: "client",
      index: true,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    userAgent: {
      type: String,
      default: "",
      maxlength: 500,
    },
    referrer: {
      type: String,
      default: "",
      maxlength: 500,
    },
  },
  {
    timestamps: true,
  },
);

// Recent events across all types (dashboard feed)
analyticsEventSchema.index({ createdAt: -1 });

// Per-event counts over time (dashboard cards, event distribution)
analyticsEventSchema.index({ event: 1, createdAt: -1 });

// Top pages (print clicks per page)
analyticsEventSchema.index({ path: 1, event: 1, createdAt: -1 });

const AnalyticsEvent =
  mongoose.models.AnalyticsEvent ||
  mongoose.model("AnalyticsEvent", analyticsEventSchema);

export default AnalyticsEvent;