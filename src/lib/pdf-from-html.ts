// src/lib/pdf-from-html.ts
// Server-only. Requires Node.js runtime.
import "server-only";
import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export interface PdfResult {
  buffer: Buffer;
  pageCount: number;
}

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

    // Request interception. Purpose:
    // - allow data: URIs and our own fonts so @font-face works
    // - block external images, scripts, analytics, and everything else
    //   that could stall networkidle and push render past the 30s limit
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

      // Allow fonts from our own site only. The worksheet HTML uses
      // <base href="<SITE_URL>/"> so relative font URLs resolve here.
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

    const marginMatch = html.match(
      /@page\s*\{[^}]*margin:\s*(\d+(?:\.\d+)?)mm\s+(\d+(?:\.\d+)?)mm/i,
    );
    const marginY = marginMatch ? parseFloat(marginMatch[1]) : 16;
    const marginX = marginMatch ? parseFloat(marginMatch[2]) : 20;

    const pdfBuffer = await page.pdf({
      format,
      printBackground: true,
      margin: {
        top: `${marginY}mm`,
        bottom: `${marginY}mm`,
        left: `${marginX}mm`,
        right: `${marginX}mm`,
      },
    });

    const pageCount = await page.evaluate(
      (marginY, pageHeightMm) => {
        const mmToPx = 3.78;
        const contentHeightPx = (pageHeightMm - marginY * 2) * mmToPx;
        const bodyHeight = document.body.getBoundingClientRect().height;
        return Math.max(1, Math.ceil(bodyHeight / contentHeightPx));
      },
      marginY,
      format === "Letter" ? 279.4 : 297,
    );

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