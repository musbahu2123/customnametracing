import sharp from "sharp";
import { renderBlogArtwork } from "@/lib/blogArtwork";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: filename } = await params;
  const match = /^(.+)\.(svg|png)$/.exec(filename);
  if (!match || match[1].length > 200) {
    return new Response("Not found", { status: 404 });
  }
  const svg = renderBlogArtwork(match[1]);
  const headers = {
    "Cache-Control": "public, max-age=3600, s-maxage=86400",
    "X-Content-Type-Options": "nosniff",
  };
  if (match[2] === "png") {
    const png = await sharp(Buffer.from(svg)).png().toBuffer();
    return new Response(new Uint8Array(png), {
      headers: { ...headers, "Content-Type": "image/png" },
    });
  }
  return new Response(svg, {
    headers: { ...headers, "Content-Type": "image/svg+xml; charset=utf-8" },
  });
}
