// src/app/api/admin/api-keys/route.ts
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { verifyAdminOrApiKey } from "@/lib/api-key-auth";
import { generateApiKey } from "@/lib/api-key-crypto";
import dbConnect from "@/lib/dbConnect";
import ApiKey from "@/models/ApiKey";

const AVAILABLE_SCOPES = [
  "blog.write",
  "blog.read",
  "stats.read",
  "apikeys.write",
] as const;

const createSchema = z.object({
  label: z.string().trim().min(1).max(100),
  scopes: z.array(z.enum(AVAILABLE_SCOPES)).optional(),
  notes: z.string().max(500).optional(),
});

/* ─── List all keys ─── */

export async function GET(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await dbConnect();
    const keys = await ApiKey.find()
      .sort({ createdAt: -1 })
      .select(
        "label prefix scopes createdBy notes usageCount lastUsedAt revokedAt createdAt",
      )
      .lean();

    return NextResponse.json(JSON.parse(JSON.stringify(keys)));
  } catch (error) {
    console.error("[api/admin/api-keys GET] error:", error);
    return NextResponse.json(
      { error: "Failed to load API keys" },
      { status: 500 },
    );
  }
}

/* ─── Create a new key ─── */

export async function POST(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request, "apikeys.write");
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.issues },
        { status: 400 },
      );
    }

    const { raw, prefix, hash } = generateApiKey();

    const createdBy = auth.via === "session" ? auth.email : auth.keyId;

    await dbConnect();
    const record = await ApiKey.create({
      label: parsed.data.label,
      keyHash: hash,
      prefix,
      scopes: parsed.data.scopes ?? [],
      createdBy,
      notes: parsed.data.notes ?? "",
    });

    // Return raw exactly once. It cannot be recovered later.
    return NextResponse.json({
      id: String(record._id),
      raw,
      prefix,
    });
  } catch (error) {
    console.error("[api/admin/api-keys POST] error:", error);
    return NextResponse.json(
      { error: "Failed to create API key" },
      { status: 500 },
    );
  }
}

/* ─── Revoke or restore a key ─── */

export async function PATCH(request: NextRequest) {
  const auth = await verifyAdminOrApiKey(request);
  if (!auth.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => null);
    const id = typeof body?.id === "string" ? body.id : "";
    const revoke = body?.revoke === true;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    await dbConnect();
    const update = revoke
      ? { $set: { revokedAt: new Date() } }
      : { $set: { revokedAt: null } };

    const result = await ApiKey.updateOne({ _id: id }, update);
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Key not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/admin/api-keys PATCH] error:", error);
    return NextResponse.json(
      { error: "Failed to update API key" },
      { status: 500 },
    );
  }
}