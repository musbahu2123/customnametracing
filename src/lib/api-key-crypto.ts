// src/lib/api-key-crypto.ts
import "server-only";
import { createHash, randomBytes } from "node:crypto";

if (!process.env.API_KEY_PEPPER) {
  throw new Error(
    "API_KEY_PEPPER is not set. Add it to .env.local and your deployment env.",
  );
}

const PEPPER = process.env.API_KEY_PEPPER;
const KEY_PREFIX = "cnt_live_";

/**
 * Generate a new API key.
 * Returns the raw key (shown to the admin exactly once), a short prefix for
 * display in the UI, and the sha256 hash to store in MongoDB.
 */
export function generateApiKey(): {
  raw: string;
  prefix: string;
  hash: string;
} {
  const random = randomBytes(32).toString("base64url");
  const raw = `${KEY_PREFIX}${random}`;
  const prefix = `${KEY_PREFIX}${random.slice(0, 8)}`;
  const hash = hashApiKey(raw);
  return { raw, prefix, hash };
}

/**
 * Deterministic hash of a raw API key using the server-side pepper.
 * sha256 is correct here because keys are high-entropy random strings,
 * not user-chosen passwords.
 */
export function hashApiKey(raw: string): string {
  return createHash("sha256").update(`${PEPPER}${raw}`).digest("hex");
}