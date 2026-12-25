// scripts/measure-fonts.mjs
// One-off. Measures per-font CSS line metrics (fontBoundingBox*) and glyph
// ink bounds (actualBoundingBox*) at 100px. Loads via file:// so data: fonts
// actually load; renders each family once so document.fonts.check is true.
// Run: node scripts/measure-fonts.mjs
import puppeteer from "puppeteer-core";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FONTS = [
  { family: "Edu Dots", file: "edu-dots.woff2" },
  { family: "Edu VIC WA NT Beginner", file: "edu-vic-wa-nt-beginner.woff2" },
  { family: "Edu NSW ACT Foundation", file: "edu-nsw-act-foundation.woff2" },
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
    ctx.font = `100px '${family}'`;
    const loaded = document.fonts.check(`100px '${family}'`);
    // CSS line metrics (font box) — used to place the CSS baseline.
    const fontBox = ctx.measureText("Hg");
    const fbbA = fontBox.fontBoundingBoxAscent ?? 0;
    const fbbD = fontBox.fontBoundingBoxDescent ?? 0;
    // Ink bounds.
    const mH = ctx.measureText("H");
    const ascent = mH.actualBoundingBoxAscent ?? 0;
    const descent = mH.actualBoundingBoxDescent ?? 0;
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
    out[family] = {
      loaded,
      fontBoundingBoxAscent: +fbbA.toFixed(1),
      fontBoundingBoxDescent: +fbbD.toFixed(1),
      ascent: +ascent.toFixed(1),
      descent: +descent.toFixed(1),
      per,
    };
  }
  return out;
}, FONTS, GROUPS);

console.log(JSON.stringify(result, null, 2));
await browser.close();
fs.unlinkSync(tmp);