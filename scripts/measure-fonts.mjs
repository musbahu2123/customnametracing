// scripts/measure-fonts.mjs
// One-off. Measures real per-font glyph metrics. Writes a temp HTML next to
// this script, loads it via file:// (so the document has a real origin and
// data: @font-face fonts actually load), renders each font once, waits for
// document.fonts.ready, then measures with canvas.
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FONTS = [
  { family: "Edu Dots", file: "edu-dots.woff2" },
  { family: "Edu VIC WA NT Beginner", file: "edu-vic-wa-nt-beginner.woff2" },
  { family: "Edu NSW ACT Foundation", file: "edu-nsw-act-foundation.woff2" },
  { family: "Playwrite Modern", file: "playwrite-modern.woff2" },
  { family: "Playwrite Trad", file: "playwrite-trad.woff2" },
];
const GROUPS = { ascender: "bdhkl", xheight: "acemnos", descender: "gjpqy", caps: "ABHE" };

const chromePath =
  process.platform === "win32"
    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    : process.platform === "darwin"
      ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
      : "/usr/bin/google-chrome";

const fontDir = path.resolve("public", "fonts");

const faces = FONTS.map(({ family, file }) => {
  const buf = fs.readFileSync(path.join(fontDir, file));
  const data = `data:font/woff2;base64,${buf.toString("base64")}`;
  return `@font-face { font-family: '${family}'; src: url('${data}') format('woff2'); font-display: block; }`;
}).join("\n");

const spans = FONTS.map(
  ({ family }) =>
    `<span style="font-family:'${family}';font-size:100px;">Hamburgefonstiv</span>`,
).join("");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${faces}</style></head><body>${spans}</body></html>`;

const tmp = path.join(os.tmpdir(), `measure-fonts-${Date.now()}.html`);
fs.writeFileSync(tmp, html, "utf8");

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
const page = await browser.newPage();
await page.goto(`file:///${tmp.replace(/\\/g, "/")}`, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);

const result = await page.evaluate((fonts, groups) => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const out = {};
  for (const { family } of fonts) {
    // Force the family into the font set by setting ctx.font; then check.
    ctx.font = `100px '${family}'`;
    const loaded = document.fonts.check(`100px '${family}'`);
    const m = ctx.measureText("H");
    const ascent = m.actualBoundingBoxAscent ?? 0;
    const descent = m.actualBoundingBoxDescent ?? 0;
    const per = {};
    for (const [group, letters] of Object.entries(groups)) {
      per[group] = {};
      for (const ch of letters) {
        const mm = ctx.measureText(ch);
        per[group][ch] = {
          ascent: +(mm.actualBoundingBoxAscent ?? 0).toFixed(1),
          descent: +(mm.actualBoundingBoxDescent ?? 0).toFixed(1),
          width: +(mm.width ?? 0).toFixed(1),
        };
      }
    }
    out[family] = { loaded, ascent: +ascent.toFixed(1), descent: +descent.toFixed(1), per };
  }
  return out;
}, FONTS, GROUPS);

console.log(JSON.stringify(result, null, 2));
await browser.close();
fs.unlinkSync(tmp);