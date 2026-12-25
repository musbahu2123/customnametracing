// src/lib/embed-fonts.ts
// Server-only. Reads the worksheet fonts from public/fonts/ and inlines them
// as data: URIs so Puppeteer does not depend on NEXT_PUBLIC_SITE_URL being
// reachable. The renderer still emits url('fonts/...') for the browser
// preview; this helper only rewrites the HTML string for the PDF path.
import "server-only";
import fs from "node:fs";
import path from "node:path";

const FONT_FILES = [
  "edu-dots.woff2",
  "edu-vic-wa-nt-beginner.woff2",
  "edu-nsw-act-foundation.woff2",
  "playwrite-modern.woff2",
  "playwrite-trad.woff2",
] as const;

let cached: Record<string, string> | null = null;

function loadFonts(): Record<string, string> {
  if (cached) return cached;
  const map: Record<string, string> = {};
  for (const file of FONT_FILES) {
    const full = path.join(process.cwd(), "public", "fonts", file);
    const buf = fs.readFileSync(full);
    map[file] = `data:font/woff2;base64,${buf.toString("base64")}`;
  }
  cached = map;
  return map;
}

export function embedFonts(html: string): string {
  const map = loadFonts();
  let out = html;
  for (const file of FONT_FILES) {
    const needle = `url('fonts/${file}')`;
    const replacement = `url('${map[file]}')`;
    out = out.split(needle).join(replacement);
    // also handle double-quoted variant just in case
    const needle2 = `url("fonts/${file}")`;
    out = out.split(needle2).join(replacement);
  }
  return out;
}