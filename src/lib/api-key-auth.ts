// src/lib/api-key-auth.ts
import "server-only";
import { verifyAdminSession } from "@/lib/admin-session";
import { hashApiKey } from "@/lib/api-key-crypto";
import dbConnect from "@/lib/dbConnect";
import ApiKey from "@/models/ApiKey";

export type AuthResult =
  | { isAdmin: true; via: "session"; email: string }
  | {
      isAdmin: true;
      via: "apikey";
      keyId: string;
      scopes: string[];
    }
  | { isAdmin: false };

const LAST_USED_THROTTLE_MS = 60 * 60 * 1000;

/**
 * Session-first, API-key-fallback admin auth.
 *
 * - If a valid admin session cookie exists, returns immediately.
 * - Otherwise, reads x-api-key, hashes it, looks up an active key, and
 *   checks the required scope.
 * - Any failure path returns { isAdmin: false }. Never throws, never 500s.
 */
export async function verifyAdminOrApiKey(
  request: Request,
  requiredScope?: string,
): Promise<AuthResult> {
  // 1. Session path
  try {
    const session = await verifyAdminSession();
    if (session.isAdmin) {
      return {
        isAdmin: true,
        via: "session",
        email: session.email ?? "",
      };
    }
  } catch {
    // swallow, fall through to key path
  }

  // 2. API key path
  try {
    const raw = request.headers.get("x-api-key");
    if (!raw) return { isAdmin: false };

    const hash = hashApiKey(raw);

    await dbConnect();
    const record = await ApiKey.findOne({
      keyHash: hash,
      revokedAt: null,
    }).lean();

    if (!record) return { isAdmin: false };

    const scopes: string[] = Array.isArray(record.scopes)
      ? record.scopes
      : [];

    if (requiredScope && !scopes.includes(requiredScope)) {
      return { isAdmin: false };
    }

    // 3. Fire-and-forget usage tracking. Never awaited, never throws.
    const now = new Date();
    const last = record.lastUsedAt
      ? new Date(record.lastUsedAt).getTime()
      : 0;
    const shouldTouchLastUsed =
      !last || now.getTime() - last > LAST_USED_THROTTLE_MS;

    if (shouldTouchLastUsed) {
      ApiKey.updateOne(
        { _id: record._id },
        { $set: { lastUsedAt: now }, $inc: { usageCount: 1 } },
      ).catch(() => {});
    } else {
      ApiKey.updateOne(
        { _id: record._id },
        { $inc: { usageCount: 1 } },
      ).catch(() => {});
    }

    return {
      isAdmin: true,
      via: "apikey",
      keyId: String(record._id),
      scopes,
    };
  } catch {
    return { isAdmin: false };
  }
}