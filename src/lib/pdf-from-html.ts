// src/lib/pdf-from-html.ts
// Server-only. Requires Node.js runtime.
import "server-only";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export interface PdfResult {
  buffer: Buffer;
  pageCount: number;
}

const REQUIRED_FONTS = [
  "Edu Dots",
  "Edu VIC WA NT Beginner",
  "Edu NSW ACT Foundation",
  "Playwrite Modern",
  "Playwrite Trad",
] as const;

export async function generatePdfFromHtml(
  html: string,
  format: "A4" | "Letter" = "A4",
): Promise<PdfResult> {
  const isVercel = process.env.VERCEL === "1";
  const isProduction = process.env.NODE_ENV === "production";
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://customnametracing.com";

  let browser;

  try {
    if (isVercel || isProduction) {
      browser = await puppeteer.launch({
        args: chromium.args,
        executablePath: await chromium.executablePath(),
        headless: true,
      });
    } else {
      const chromePath =
        process.platform === "win32"
          ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
          : process.platform === "darwin"
            ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
            : "/usr/bin/google-chrome";

      browser = await puppeteer.launch({
        executablePath: chromePath,
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });
    }

    const page = await browser.newPage();

    // Request interception: allow data:/blob: URIs (embedded fonts) and
    // fonts from our own site (fallback if embedding did not happen).
    // Block external images, scripts, analytics, everything else.
    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const url = req.url();
      const resourceType = req.resourceType();

      if (
        url.startsWith("data:") ||
        url.startsWith("blob:") ||
        url === "about:blank" ||
        url.startsWith("file://")
      ) {
        return req.continue();
      }

      if (resourceType === "font" && url.startsWith(siteUrl)) {
        return req.continue();
      }

      if (resourceType === "stylesheet" || resourceType === "script") {
        return req.continue();
      }

      return req.abort();
    });

    await page.setContent(html, {
      waitUntil: "load",
      timeout: 60000,
    });

    // Wait for fonts to finish loading before rendering the PDF.
    await page.evaluate(async () => {
      await document.fonts.ready;
    });

    // Report any required font that did not load (warning only; PDF still
    // renders with fallback glyphs for the missing font).
    const missing = await page.evaluate(
      (fonts: readonly string[]) => {
        const missing: string[] = [];
        for (const f of fonts) {
          if (!document.fonts.check(`1em '${f}'`)) {
            missing.push(f);
          }
        }
        return missing;
      },
      REQUIRED_FONTS,
    );
    if (missing.length > 0) {
      console.warn(
        "[pdf-from-html] fonts not loaded:",
        missing.join(", "),
        "(PDF will use fallback for those glyphs)",
      );
    }

    // Zero PDF margins + preferCSSPageSize: the sheet's own
    // padding: 16mm 20mm provides the content inset, and @page size
    // (A4 or Letter) comes from the HTML. No double margin.
    const pdfBuffer = await page.pdf({
      format,
      printBackground: true,
      preferCSSPageSize: true,
    });

    // Accurate page count: one .sheet element per printed page.
    const pageCount = await page.evaluate(() => {
      const sheets = document.querySelectorAll(".sheet");
      return Math.max(1, sheets.length);
    });

    return {
      buffer: Buffer.from(pdfBuffer),
      pageCount,
    };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}