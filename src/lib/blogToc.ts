// src/lib/blogToc.ts
export interface TocItem {
  id: string;
  text: string;
  level: number;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, " ");
}

const HEADING_RE = /<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;

// Extracts H2/H3 headings and injects stable anchor ids into the HTML in a
// single pass so the table of contents and the ids always match.
export function processContent(content: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const seen = new Set<string>();
  HEADING_RE.lastIndex = 0;

  const html = content.replace(
    HEADING_RE,
    (whole, level: string, attrs: string, inner: string) => {
      const text = stripTags(inner).trim();
      if (!text) return whole;

      const existingId = /id\s*=\s*"([^"]+)"/i.exec(attrs);
      let id: string;
      if (existingId) {
        id = existingId[1];
      } else {
        const base = slugify(text);
        id = base;
        let n = 1;
        while (seen.has(id)) id = `${base}-${n++}`;
        seen.add(id);
      }

      toc.push({ id, text, level: parseInt(level, 10) });

      if (existingId) return whole;
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    },
  );

  return { html, toc };
}
