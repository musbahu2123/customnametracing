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
export type LetterCase = "upper" | "lower" | "pairs";

export interface SectionLabels {
  look: string;
  trace: string;
  write: string;
}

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
  repeat?: number;
  letterCase?: LetterCase;
  locale?: string;
  titleSuffix?: string;
  sectionLabels?: SectionLabels;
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

const FONT_SIZE_MM: Record<FontSize, number> = {
  small: 14,
  medium: 18,
  large: 22,
};

// Font families used by the renderer. Kept here so baseline offsets can be
// keyed per family.
const FONT_FAMILY = {
  print: "'Edu VIC WA NT Beginner', cursive",
  printDotted: "'Edu Dots', cursive",
  foundation: "'Edu NSW ACT Foundation', cursive",
  cursive: "'Playwrite Trad', cursive",
  cursiveModern: "'Playwrite Modern', cursive",
} as const;

// Per-font baseline offset, as a fraction of the font size. The letters sit
// on the bottom writing line (the baseline). Each font has different
// ascender/descender metrics, so the baseline line is positioned per font.
// These are starting values; adjust after visual check.
const BASELINE_OFFSET: Record<string, number> = {
  [FONT_FAMILY.print]: 0.22,
  [FONT_FAMILY.printDotted]: 0.22,
  [FONT_FAMILY.foundation]: 0.2,
  [FONT_FAMILY.cursive]: 0.24,
  [FONT_FAMILY.cursiveModern]: 0.24,
};

// Number of times a letter or number is repeated to fill a row.
// Overflow is clipped by CSS, so this just needs to be large enough
// that the row always looks full at any screen width.
const ROW_REPEAT = 30;

const MIN_FONT_MM = 12;

function getBaseUrl(): string {
  const site =
    process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";
  return `${site.replace(/\/$/, "")}/`;
}

function fontForInk(style: Style, ink: Ink): string {
  if (ink === "dotted") {
    // Real dotted font only exists for print. For cursive/foundation we
    // deliberately fall back to the solid font; the UI disables the
    // dotted option for those styles (see TracingGenerator).
    if (style === "cursive") return FONT_FAMILY.cursive;
    if (style === "dnealian") return FONT_FAMILY.foundation;
    return FONT_FAMILY.printDotted;
  }
  if (style === "cursive") return FONT_FAMILY.cursive;
  if (style === "dnealian") return FONT_FAMILY.foundation;
  return FONT_FAMILY.print;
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

function baselineFor(style: Style, ink: Ink): number {
  const font = fontForInk(style, ink);
  return BASELINE_OFFSET[font] ?? 0.22;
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

function getSourceChars(config: WorksheetConfig): string[] {
  const defaultSource =
    config.mode === "letters" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ" : "0123456789";
  const raw = (config.text || "").replace(/\s+/g, "");
  const source = raw || defaultSource;
  if (!source) return [" "];

  if (config.mode === "letters") {
    const caseMode = config.letterCase ?? "upper";
    if (caseMode === "lower") return Array.from(source.toLowerCase());
    if (caseMode === "pairs") {
      return Array.from(source.toUpperCase()).map((c) => c + c.toLowerCase());
    }
    return Array.from(source.toUpperCase());
  }
  return Array.from(source);
}

// Conservative estimate of how many copies of a text fit on one row at a
// given font size. Used to cap `repeat` to whole copies so a repetition is
// never clipped mid-name. Assumes roughly 0.62em average glyph advance and
// the 4mm left/right text inset.
function fitCopiesInRow(text: string, fontMm: number, paperWidthMm: number): number {
  const usable = paperWidthMm - 40; // page padding is 20mm each side
  const textArea = usable - 8; // .text has left:4mm right:4mm
  const perChar = fontMm * 0.62;
  const oneCopy = Math.max(1, text.length) * perChar;
  if (oneCopy <= 0) return 1;
  const fit = Math.floor(textArea / oneCopy);
  return Math.max(1, fit);
}

function getRowContent(
  config: WorksheetConfig,
  rowIndex: number,
  fontMm: number,
): RowContent {
  if (
    config.mode === "name" ||
    config.mode === "words" ||
    config.mode === "sight-words"
  ) {
    const text = config.text || " ";
    const requested = Math.max(1, config.repeat ?? 1);
    const paperWidthMm = config.paper === "A4" ? 210 : 215.9;
    const maxCopies = fitCopiesInRow(text, fontMm, paperWidthMm);
    const repeat = Math.min(requested, maxCopies);
    const display = repeat > 1 ? Array(repeat).fill(text).join(" ") : text;
    return { display, label: text };
  }

  const chars = getSourceChars(config);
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
    textBlock = `<div class="start-dot"></div>`;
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

function renderBlankCell(lineStyle: LineStyle, showGuides: boolean): string {
  const c = guidelineColors(lineStyle);
  const guides = showGuides
    ? `
      <div class="line line-top" style="border-color:${c.top};"></div>
      <div class="line line-mid" style="border-color:${c.mid};"></div>
      <div class="line line-bottom" style="border-color:${c.bottom};"></div>`
    : "";
  return `
    <div class="cell">
      ${guides}
      <div class="start-dot"></div>
    </div>
  `.trim();
}

function defaultSectionLabels(): SectionLabels {
  return { look: "Look", trace: "Trace", write: "Write" };
}

function sectionLabelFor(
  labels: SectionLabels,
  section: "look" | "trace" | "write",
): string {
  return labels[section];
}

export function renderWorksheetHtml(config: WorksheetConfig): string {
  const paper = PAPER[config.paper];
  const showGuides = config.showGuides !== false;
  const ruling = rulingFor(config.lineStyle);
  const columns = Math.max(1, Math.min(config.columns ?? 1, 6));
  const isGrid =
    (config.mode === "letters" || config.mode === "numbers") && columns > 1;
  const isChars = config.mode === "letters" || config.mode === "numbers";
  const chars = isChars ? getSourceChars(config) : [];
  const sectionLabels = config.sectionLabels ?? defaultSectionLabels();

  // Font size is decoupled from page count: use the preferred size with a
  // 12mm floor, and paginate when there are more rows than fit on one page.
  const preferredMm = FONT_SIZE_MM[config.fontSize ?? "medium"];
  const effectiveMm = Math.max(MIN_FONT_MM, preferredMm);
  const fontSize = `${effectiveMm}mm`;

  const paperHeightMm = config.paper === "A4" ? 297 : 279.4;
  // Page padding is 16mm top + 16mm bottom = 32mm. Reserve 45mm for
  // header, title, and section labels.
  const availableForRows = paperHeightMm - 32 - 45;
  const rowUnit = ruling.row + 0.45;
  const rowsPerPage = Math.max(
    1,
    Math.floor(availableForRows / (rowUnit * effectiveMm)),
  );

  // Cell count that is actually rendered.
  // Grid mode: every requested char exactly once, padded with blanks in
  // the last row so the grid stays rectangular. Rows above that are not
  // forced, so letters are never repeated just to fill the grid.
  // Row mode: `rows` (clamped 1..40) is the target row count.
  let total: number;
  let gridCellCount = 0;
  if (isGrid) {
    gridCellCount = chars.length;
    total = Math.max(1, Math.ceil(gridCellCount / columns));
  } else {
    const requested = Math.max(1, Math.min(config.rows, 40));
    total = isChars && chars.length > 1
      ? Math.max(requested, Math.ceil(chars.length / columns))
      : requested;
  }

  // Section allocation. Look/Trace/Write must each be meaningful when
  // there is room. Order of precedence when total is small:
  // reference -> trace -> write.
  let referenceRows = Math.max(0, Math.min(config.referenceRows, total));
  let blankRows = Math.max(0, Math.min(config.blankRows, total - referenceRows));
  let inkRows = total - referenceRows - blankRows;

  if (total >= 3) {
    if (referenceRows < 1) referenceRows = 1;
    if (inkRows < 1) {
      const need = 1 - inkRows;
      // Borrow from blankRows first, then from referenceRows.
      const fromBlank = Math.min(need, blankRows);
      blankRows -= fromBlank;
      inkRows += fromBlank;
      if (inkRows < 1) {
        const fromRef = Math.min(1 - inkRows, referenceRows - 1);
        referenceRows -= fromRef;
        inkRows += fromRef;
      }
    }
    if (blankRows < 1) {
      const need = 1 - blankRows;
      const fromInk = Math.min(need, inkRows - 1);
      inkRows -= fromInk;
      blankRows += fromInk;
    }
  }
  // Recompute in case adjustments above changed totals (they should not).
  inkRows = total - referenceRows - blankRows;

  const items: { section: "look" | "trace" | "write"; html: string }[] = [];
  if (isGrid) {
    // Build the exact grid cells: every char once, then blanks to fill the
    // last row so the grid is rectangular.
    const cells: { char: string | null }[] = chars.map((c) => ({ char: c }));
    const remainder = cells.length % columns;
    if (remainder !== 0) {
      for (let i = 0; i < columns - remainder; i++) cells.push({ char: null });
    }
    // Split cells into rows, then assign rows to sections using the same
    // reference/ink/blank counts (recomputed to row counts for the grid).
    const gridRows = Math.ceil(cells.length / columns);
    const lookRowCount = Math.min(referenceRows, gridRows);
    const traceRowCount = Math.min(inkRows, gridRows - lookRowCount);
    const writeRowCount = Math.min(blankRows, gridRows - lookRowCount - traceRowCount);
    // Any leftover grid rows go to trace (so nothing is dropped).
    const extra = gridRows - lookRowCount - traceRowCount - writeRowCount;

    let rowCursor = 0;
    const pushRow = (
      section: "look" | "trace" | "write",
      rowCells: { char: string | null }[],
      inkForSection: Ink,
    ) => {
      const html = rowCells
        .map((cell) =>
          cell.char === null
            ? renderBlankCell(config.lineStyle, showGuides)
            : renderCell(
                cell.char,
                config.style,
                inkForSection,
                config.lineStyle,
                showGuides,
              ),
        )
        .join("");
      items.push({ section, html });
    };

    for (let r = 0; r < lookRowCount; r++) {
      const rowCells = cells.slice(r * columns, (r + 1) * columns);
      pushRow("look", rowCells, "solid");
      rowCursor++;
    }
    for (let r = 0; r < traceRowCount + extra; r++) {
      const rowCells = cells.slice(rowCursor * columns, (rowCursor + 1) * columns);
      pushRow("trace", rowCells, config.ink);
      rowCursor++;
    }
    for (let r = 0; r < writeRowCount; r++) {
      const rowCells = cells.slice(rowCursor * columns, (rowCursor + 1) * columns);
      pushRow("write", rowCells, config.ink);
      rowCursor++;
    }
  } else {
    for (let i = 0; i < referenceRows; i++) {
      const c = getRowContent(config, i, effectiveMm);
      items.push({
        section: "look",
        html: renderRow(
          c.display,
          c.label,
          config.style,
          "solid",
          config.lineStyle,
          false,
          showGuides,
        ),
      });
    }
    for (let i = 0; i < inkRows; i++) {
      const c = getRowContent(config, referenceRows + i, effectiveMm);
      items.push({
        section: "trace",
        html: renderRow(
          c.display,
          c.label,
          config.style,
          config.ink,
          config.lineStyle,
          false,
          showGuides,
        ),
      });
    }
    for (let i = 0; i < blankRows; i++) {
      const c = getRowContent(config, referenceRows + inkRows + i, effectiveMm);
      items.push({
        section: "write",
        html: renderRow(
          c.display,
          c.label,
          config.style,
          config.ink,
          config.lineStyle,
          true,
          showGuides,
        ),
      });
    }
  }

  const pageCount = Math.max(1, Math.ceil(items.length / rowsPerPage));
  const pages: string[] = [];
  for (let p = 0; p < pageCount; p++) {
    const slice = items.slice(p * rowsPerPage, (p + 1) * rowsPerPage);
    const parts: string[] = [];
    let last = "";
    for (const item of slice) {
      if (item.section !== last) {
        parts.push(
          `<div class="section-label">${escapeHtml(
            sectionLabelFor(sectionLabels, item.section),
          )}</div>`,
        );
        last = item.section;
      }
      parts.push(item.html);
    }
    pages.push(
      isGrid
        ? `<div class="grid" style="--ws-cols:${columns};">${parts.join("")}</div>`
        : parts.join(""),
    );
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

  // Baseline offset is keyed by the font actually used for the body text.
  const bodyBaseline = baselineFor(config.style, config.ink);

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
    font-family: 'Edu VIC WA NT Beginner';
    src: url('fonts/edu-vic-wa-nt-beginner.woff2') format('woff2');
    font-display: block;
  }
  @font-face {
    font-family: 'Edu NSW ACT Foundation';
    src: url('fonts/edu-nsw-act-foundation.woff2') format('woff2');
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
  .section-label {
    font-family: Arial, sans-serif;
    font-size: 10pt;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b7280;
    margin: 6mm 0 3mm;
  }
  .grid .section-label {
    grid-column: 1 / -1;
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
  .line-top { bottom: calc(var(--ws-font, 18mm) * calc(var(--ws-top, 0.72) + var(--ws-baseline, 0.22))); }
  .line-mid { bottom: calc(var(--ws-font, 18mm) * calc(var(--ws-mid, 0.5) + var(--ws-baseline, 0.22))); border-top-width: 0.3mm; border-top-style: dashed; }
  .line-bottom { bottom: calc(var(--ws-font, 18mm) * var(--ws-baseline, 0.22)); border-top-width: 0; border-bottom-style: solid; border-bottom-width: 0.4mm; }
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
      display: block;
      overflow: auto;
      min-height: 100vh;
    }
    .sheet {
      display: none;
      margin: 0 auto;
      zoom: calc(var(--fit-scale, 1) * var(--user-zoom, 1));
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }
    .sheet.is-active {
      display: block;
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
      display: block !important;
      zoom: 1 !important;
      box-shadow: none;
      visibility: visible !important;
      animation: none !important;
    }
  }
</style>
</head>
<body>
  ${pages
    .map(
      (pageHtml, idx) => `
  <div class="sheet${idx === 0 ? " is-active" : ""}" data-page-index="${idx}" style="--ws-font:${fontSize};--ws-top:${ruling.top};--ws-mid:${ruling.mid};--ws-row:${ruling.row};--ws-baseline:${bodyBaseline};--ws-cols:${columns};">
    <div class="sheet-header">
      <div class="sheet-title">${escapeHtml(titleText)}</div>
    </div>
    ${pageHtml}
    ${watermarkHtml}
  </div>`,
    )
    .join("")}
  <script>
    (function () {
      var root = document.documentElement;
      var sheets = Array.prototype.slice.call(document.querySelectorAll('.sheet'));
      if (!sheets.length) return;

      var current = 1;
      var pageCount = sheets.length;

      function activeSheet() {
        return sheets[current - 1] || sheets[0];
      }

      function fit() {
        var sheet = activeSheet();
        if (!sheet) return;
        var w = sheet.offsetWidth;
        var h = sheet.offsetHeight;
        var availW = window.innerWidth;
        var availH = window.innerHeight;
        if (availW > 0 && w > 0 && availH > 0 && h > 0) {
          var scale = Math.min(availW / w, availH / h);
          root.style.setProperty('--fit-scale', String(scale));
        }
      }

      function setActive(page) {
        var next = Math.max(1, Math.min(page, pageCount));
        if (next === current) return;
        current = next;
        sheets.forEach(function (s, i) {
          if (i === current - 1) s.classList.add('is-active');
          else s.classList.remove('is-active');
        });
        fit();
        try {
          window.parent.postMessage(
            { type: 'worksheet-page-changed', page: current },
            '*',
          );
        } catch (e) {}
      }

      function postPages() {
        try {
          window.parent.postMessage(
            { type: 'worksheet-pages', pageCount: pageCount },
            '*',
          );
        } catch (e) {}
      }

      function onMessage(event) {
        var data = event.data;
        if (!data || typeof data !== 'object') return;
        if (data.type === 'worksheet-set-page' && typeof data.page === 'number') {
          setActive(data.page);
        }
        if (data.type === 'worksheet-set-zoom' && typeof data.zoom === 'number') {
          root.style.setProperty('--user-zoom', String(data.zoom));
        }
      }

      window.addEventListener('message', onMessage);

      function init() {
        fit();
        postPages();
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
      } else {
        init();
      }
      window.addEventListener('load', function () {
        fit();
        postPages();
      });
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