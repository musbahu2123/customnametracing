// src/lib/renderWorksheet.ts
// Pure function that turns a config into a full HTML worksheet document.
// Same output for the live preview iframe, the free browser print path,
// and the paid Puppeteer bulk path. This is the contract.

export type Mode = "name" | "letters" | "numbers" | "words" | "sight-words";
export type Style = "print" | "cursive" | "dnealian";
export type Ink = "dotted" | "outline" | "faded" | "solid" | "blank";
export type LineStyle =
  | "standard"
  | "blue-red-blue"
  | "sky-grass-worm"
  | "wide-ruled"
  | "narrow-ruled";
export type FontSize = "small" | "medium" | "large";

export interface WorksheetConfig {
  text: string;
  mode: Mode;
  style: Style;
  ink: Ink;
  lineStyle: LineStyle;
  rows: number;
  referenceRows: number;
  blankRows: number;
  paper: "A4" | "Letter";
  watermark: boolean;
  fontSize?: FontSize;
  showGuides?: boolean;
  columns?: number;
  locale?: string;
  titleSuffix?: string;
}

const PAPER = {
  A4: { width: "210mm", height: "297mm", margin: "16mm 20mm", format: "A4" },
  Letter: {
    width: "8.5in",
    height: "11in",
    margin: "16mm 20mm",
    format: "Letter",
  },
} as const;

const FONT_SIZES: Record<FontSize, string> = {
  small: "14mm",
  medium: "18mm",
  large: "22mm",
} as const;

// Number of times a letter or number is repeated to fill a row.
// Overflow is clipped by CSS, so this just needs to be large enough
// that the row always looks full at any screen width.
const ROW_REPEAT = 30;

function getBaseUrl(): string {
  const site =
    process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";
  return `${site.replace(/\/$/, "")}/`;
}

function fontForInk(style: Style, ink: Ink): string {
  if (ink === "dotted") {
    if (style === "cursive") return "'Playwrite Trad', cursive";
    return "'Edu Dots', cursive";
  }
  if (style === "cursive") return "'Playwrite Trad', cursive";
  return "'Playwrite Modern', cursive";
}

function inkCss(style: Style, ink: Ink): string {
  const font = fontForInk(style, ink);
  const spacing = style === "cursive" ? "0" : "0.1em";
  switch (ink) {
    case "dotted":
      return `font-family:${font};color:#999;letter-spacing:${spacing};`;
    case "outline":
      return `font-family:${font};color:transparent;-webkit-text-stroke:1px #bbb;letter-spacing:${spacing};`;
    case "faded":
      return `font-family:${font};color:#ccc;letter-spacing:${spacing};`;
    case "solid":
      return `font-family:${font};color:#111;letter-spacing:${spacing};`;
    case "blank":
      return `font-family:${font};letter-spacing:${spacing};`;
  }
}

function guidelineColors(lineStyle: LineStyle): {
  top: string;
  mid: string;
  bottom: string;
} {
  switch (lineStyle) {
    case "blue-red-blue":
      return { top: "#3b82f6", mid: "#ef4444", bottom: "#3b82f6" };
    case "sky-grass-worm":
      return { top: "#60a5fa", mid: "#22c55e", bottom: "#a16207" };
    default:
      return { top: "#9ca3af", mid: "#d1d5db", bottom: "#9ca3af" };
  }
}

function rulingFor(
  lineStyle: LineStyle,
): { top: number; mid: number; row: number } {
  switch (lineStyle) {
    case "wide-ruled":
      return { top: 0.85, mid: 0.6, row: 1.05 };
    case "narrow-ruled":
      return { top: 0.62, mid: 0.42, row: 0.78 };
    default:
      return { top: 0.72, mid: 0.5, row: 0.9 };
  }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface RowContent {
  display: string;
  label: string;
}

function getRowContent(config: WorksheetConfig, rowIndex: number): RowContent {
  if (
    config.mode === "name" ||
    config.mode === "words" ||
    config.mode === "sight-words"
  ) {
    const text = config.text || " ";
    return { display: text, label: text };
  }

  const defaultSource =
    config.mode === "letters" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "0123456789";

  const source = (config.text || defaultSource)
    .toUpperCase()
    .replace(/\s+/g, "");
  if (!source) return { display: " ", label: " " };

  const chars = Array.from(source);
  const char = chars[rowIndex % chars.length];
  const display = Array(ROW_REPEAT).fill(char).join("\u00A0");
  return { display, label: char };
}

function renderRow(
  displayText: string,
  labelText: string,
  style: Style,
  ink: Ink,
  lineStyle: LineStyle,
  isBlank: boolean,
  showGuides: boolean,
): string {
  const c = guidelineColors(lineStyle);
  const escapedDisplay = escapeHtml(displayText);
  const escapedLabel = escapeHtml(labelText);

  let textBlock: string;
  if (isBlank) {
    textBlock =
      `<div class="text" style="${inkCss(style, "solid")};visibility:hidden;">${escapedDisplay}</div>` +
      `<div class="start-dot"></div>`;
  } else {
    textBlock =
      `<div class="text" style="${inkCss(style, ink)}">${escapedDisplay}</div>` +
      `<div class="start-dot"></div>`;
  }

  const guides = showGuides
    ? `
      <div class="line line-top" style="border-color:${c.top};"></div>
      <div class="line line-mid" style="border-color:${c.mid};"></div>
      <div class="line line-bottom" style="border-color:${c.bottom};"></div>`
    : "";

  return `
    <div class="row" aria-label="${escapedLabel}">
      ${guides}
      ${textBlock}
    </div>
  `.trim();
}

function renderCell(
  char: string,
  style: Style,
  ink: Ink,
  lineStyle: LineStyle,
  showGuides: boolean,
): string {
  const c = guidelineColors(lineStyle);
  const escaped = escapeHtml(char);
  const guides = showGuides
    ? `
      <div class="line line-top" style="border-color:${c.top};"></div>
      <div class="line line-mid" style="border-color:${c.mid};"></div>
      <div class="line line-bottom" style="border-color:${c.bottom};"></div>`
    : "";
  return `
    <div class="cell">
      ${guides}
      <div class="text" contenteditable="true" spellcheck="false" style="${inkCss(style, ink)}">${escaped}</div>
      <div class="start-dot"></div>
    </div>
  `.trim();
}

function renderGrid(
  chars: string[],
  columns: number,
  rows: number,
  style: Style,
  ink: Ink,
  lineStyle: LineStyle,
  showGuides: boolean,
): string {
  const cells: string[] = [];
  const count = rows * columns;
  for (let i = 0; i < count; i++) {
    const char = chars[i % chars.length];
    cells.push(renderCell(char, style, ink, lineStyle, showGuides));
  }
  return `<div class="grid" style="--ws-cols:${columns};">${cells.join("")}</div>`;
}

export function renderWorksheetHtml(config: WorksheetConfig): string {
  const paper = PAPER[config.paper];
  const fontSize = FONT_SIZES[config.fontSize ?? "medium"];
  const showGuides = config.showGuides !== false;
  const ruling = rulingFor(config.lineStyle);
  const total = Math.max(1, Math.min(config.rows, 20));
  const referenceRows = Math.max(0, Math.min(config.referenceRows, total));
  const blankRows = Math.max(
    0,
    Math.min(config.blankRows, total - referenceRows),
  );
  const inkRows = total - referenceRows - blankRows;

  const rowHtml: string[] = [];
  for (let i = 0; i < referenceRows; i++) {
    const c = getRowContent(config, i);
    rowHtml.push(
      renderRow(c.display, c.label, config.style, config.ink, config.lineStyle, false, showGuides),
    );
  }
  for (let i = 0; i < inkRows; i++) {
    const c = getRowContent(config, referenceRows + i);
    rowHtml.push(
      renderRow(
        c.display,
        c.label,
        config.style,
        config.ink,
        config.lineStyle,
        false,
        showGuides,
      ),
    );
  }
  for (let i = 0; i < blankRows; i++) {
    const c = getRowContent(config, referenceRows + inkRows + i);
    rowHtml.push(
      renderRow(
        c.display,
        c.label,
        config.style,
        config.ink,
        config.lineStyle,
        true,
        showGuides,
      ),
    );
  }

  const columns = Math.max(1, Math.min(config.columns ?? 1, 6));
  const isGrid =
    (config.mode === "letters" || config.mode === "numbers") && columns > 1;

  let bodyHtml: string;
  if (isGrid) {
    const defaultSource =
      config.mode === "letters"
        ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        : "0123456789";
    const source = (config.text || defaultSource)
      .toUpperCase()
      .replace(/\s+/g, "");
    const chars = source ? Array.from(source) : [" "];
    bodyHtml = renderGrid(
      chars,
      columns,
      total,
      config.style,
      config.ink,
      config.lineStyle,
      showGuides,
    );
  } else {
    bodyHtml = rowHtml.join("");
  }

  const base = getBaseUrl();
  const watermarkHtml = config.watermark
    ? `<div class="watermark">customnametracing.com</div>`
    : "";

  const titleText =
    config.text ||
    (config.mode === "letters"
      ? "A-Z"
      : config.mode === "numbers"
        ? "0-9"
        : "Name");

  return `<!DOCTYPE html>
<html lang="${config.locale ?? "en"}">
<head>
<meta charset="utf-8">
<base href="${base}">
<title>${escapeHtml(titleText)} - ${escapeHtml(config.titleSuffix ?? "Name Tracing Worksheet")}</title>
<style>
  @font-face {
    font-family: 'Edu Dots';
    src: url('fonts/edu-dots.woff2') format('woff2');
    font-display: block;
  }
  @font-face {
    font-family: 'Playwrite Modern';
    src: url('fonts/playwrite-modern.woff2') format('woff2');
    font-display: block;
  }
  @font-face {
    font-family: 'Playwrite Trad';
    src: url('fonts/playwrite-trad.woff2') format('woff2');
    font-display: block;
  }
  @page {
    size: ${paper.format};
    margin: 0;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #fff;
    color: #111;
  }
  .sheet {
    width: ${paper.width};
    min-height: ${paper.height};
    padding: ${paper.margin};
    position: relative;
    page-break-after: always;
    visibility: hidden;
    animation: revealSheet 0.01s 3s forwards;
  }
  @keyframes revealSheet {
    to { visibility: visible; }
  }
  .sheet:last-child { page-break-after: auto; }
  .sheet-header {
    text-align: center;
    margin-bottom: 10mm;
  }
  .sheet-title {
    font-family: Arial, sans-serif;
    font-size: 20pt;
    font-weight: 700;
    color: #111;
    line-height: 1.2;
  }
  .row {
    position: relative;
    height: calc(var(--ws-font, 18mm) * var(--ws-row, 0.9));
    margin-bottom: calc(var(--ws-font, 18mm) * 0.45);
    page-break-inside: avoid;
  }
  .line {
    position: absolute;
    left: 0;
    right: 0;
    border-top-style: solid;
    border-top-width: 0.4mm;
  }
  .line-top { bottom: calc(var(--ws-font, 18mm) * var(--ws-top, 0.72)); }
  .line-mid { bottom: calc(var(--ws-font, 18mm) * var(--ws-mid, 0.5)); border-top-width: 0.3mm; border-top-style: dashed; }
  .line-bottom { bottom: 0; border-top-width: 0; border-bottom-style: solid; border-bottom-width: 0.4mm; }
  .text {
    position: absolute;
    bottom: 0;
    left: 4mm;
    right: 4mm;
    font-size: var(--ws-font, 18mm);
    line-height: 1;
    letter-spacing: 0.06em;
    white-space: nowrap;
    overflow: hidden;
  }
  .start-dot {
    position: absolute;
    bottom: 3mm;
    left: 5mm;
    width: 2mm;
    height: 2mm;
    border-radius: 50%;
    background: #d1d5db;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(var(--ws-cols, 1), 1fr);
    column-gap: 8mm;
  }
  .cell {
    position: relative;
    height: calc(var(--ws-font, 18mm) * var(--ws-row, 0.9));
    margin-bottom: calc(var(--ws-font, 18mm) * 0.45);
    page-break-inside: avoid;
  }
  .cell .text {
    left: 2mm;
    right: 2mm;
    text-align: center;
    outline: none;
  }
  .cell .start-dot {
    left: 3mm;
  }
  .watermark {
    position: absolute;
    bottom: 6mm;
    right: 8mm;
    font-family: Arial, sans-serif;
    font-size: 8pt;
    color: #d1d5db;
    letter-spacing: 0.02em;
  }
  @media screen {
    html, body {
      background: #f5f5f5;
    }
    body {
      display: flex;
      justify-content: center;
      align-items: flex-start;
      overflow: hidden;
      min-height: 100vh;
    }
    .sheet {
      zoom: var(--fit-scale, 1);
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }
  }
  @media print {
    html, body {
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      background: white;
    }
    body {
      display: block;
      min-height: auto;
      overflow: visible;
    }
    .sheet {
      zoom: 1 !important;
      box-shadow: none;
      visibility: visible;
      animation: none;
    }
  }
</style>
</head>
<body>
  <div class="sheet" style="--ws-font:${fontSize};--ws-top:${ruling.top};--ws-mid:${ruling.mid};--ws-row:${ruling.row};--ws-cols:${columns};">
    <div class="sheet-header">
      <div class="sheet-title">${escapeHtml(titleText)}</div>
    </div>
    ${bodyHtml}
    ${watermarkHtml}
  </div>
  <script>
    (function () {
      var root = document.documentElement;
      var sheet = document.querySelector('.sheet');
      if (!sheet) return;
      function fit() {
        var w = sheet.offsetWidth;
        var h = sheet.offsetHeight;
        var availW = window.innerWidth;
        var availH = window.innerHeight;
        if (availW > 0 && w > 0 && availH > 0 && h > 0) {
          var scale = Math.min(availW / w, availH / h);
          root.style.setProperty('--fit-scale', String(scale));
        }
        sheet.style.visibility = 'visible';
        sheet.style.animation = 'none';
      }
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fit);
      } else {
        fit();
      }
      window.addEventListener('load', fit);
      window.addEventListener('resize', fit);
      window.addEventListener('beforeprint', function () {
        root.style.setProperty('--fit-scale', '1');
      });
    })();
  </script>
  <script>
    (function () {
      var grid = document.querySelector('.grid');
      if (!grid) return;
      grid.addEventListener('focusout', function (e) {
        var t = e.target;
        if (!t || !t.closest || !t.closest('.cell')) return;
        var cells = Array.prototype.map.call(
          grid.querySelectorAll('.cell .text'),
          function (el) { return el.textContent || ''; }
        );
        window.parent.postMessage({ type: 'worksheet-edit', cells: cells }, '*');
      });
    })();
  </script>
</body>
</html>`;
}