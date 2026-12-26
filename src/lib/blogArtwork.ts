export function blogArtworkUrl(slug: string, format: "svg" | "png" = "svg") {
  return `/blog-image/${encodeURIComponent(slug)}.${format}`;
}

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;",
  })[character] || character);
}

function headingLines(slug: string): string[] {
  const words = slug.replace(/-+/g, " ").trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const raw of words) {
    const word = raw.charAt(0).toUpperCase() + raw.slice(1);
    if (line && (line + " " + word).length > 20) {
      lines.push(line);
      line = "";
    }
    line += (line ? " " : "") + word;
  }
  if (line) lines.push(line);
  if (lines.length > 4) {
    lines.length = 4;
    lines[3] = lines[3].slice(0, 18) + "…";
  }
  return lines.length ? lines : ["Blog Post"];
}

export function renderBlogArtwork(slug: string): string {
  const lines = headingLines(slug);
  const longest = Math.max(...lines.map((line) => line.length));
  const fontSize = Math.min(58, Math.floor(565 / Math.max(longest, 1) * 1.65));
  const lineHeight = Math.round(fontSize * 1.18);
  const heading = lines.map((line, index) =>
    `<text x="72" y="${208 + index * lineHeight}" font-size="${fontSize}" font-weight="800" fill="${index === lines.length - 1 ? "#0f766e" : "#1c1917"}">${escapeXml(line)}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
  <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#fffbeb"/><stop offset="1" stop-color="#fff5d8"/></linearGradient>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#0d9488" opacity=".18"/></pattern>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feGaussianBlur stdDeviation="13"/></filter>
</defs>
<rect width="1200" height="630" fill="url(#paper)"/>
<path d="M755 0 H1200 V630 H680 Q735 510 703 360 Q670 180 755 0Z" fill="#e4f7ee"/>
<path d="M795 0 H1200 V630 H730 Q790 500 750 335 Q713 170 795 0Z" fill="url(#dots)"/>
<g font-family="Arial, Helvetica, sans-serif">
  <rect x="72" y="65" width="62" height="62" rx="14" fill="#0d9488"/>
  <text x="103" y="109" text-anchor="middle" font-size="36" font-weight="800" fill="white">N</text>
  <text x="150" y="105" font-size="25" font-weight="700" fill="#1c1917">Custom Name Tracing</text>
  ${heading}
  <rect x="73" y="${Math.min(506, 232 + (lines.length - 1) * lineHeight)}" width="75" height="7" rx="3.5" fill="#f59e0b"/>
  <rect x="72" y="542" width="303" height="43" rx="21.5" fill="#f0fdfa" stroke="#b8e9d5"/>
  <text x="94" y="570" font-size="19" font-weight="600" fill="#0f766e">CustomNameTracing.com</text>
  <g transform="rotate(8 930 316)">
    <rect x="756" y="83" width="350" height="474" rx="17" fill="#397467" opacity=".23" filter="url(#shadow)"/>
    <rect x="746" y="70" width="350" height="474" rx="15" fill="white" stroke="#b8e9d5" stroke-width="2"/>
    <text x="773" y="106" font-size="15" font-weight="700" letter-spacing="2" fill="#0f766e">NAME PRACTICE</text>
    <path d="M773 121 H1068" stroke="#d1fae5" stroke-width="2"/>
    <g fill="none" stroke-width="1.7">
      <path d="M773 175 H1068 M773 267 H1068 M773 359 H1068 M773 451 H1068" stroke="#93c5cb"/>
      <path d="M773 204 H1068 M773 296 H1068 M773 388 H1068 M773 480 H1068" stroke="#a7c7cd" stroke-dasharray="5 5"/>
      <path d="M773 231 H1068 M773 323 H1068 M773 415 H1068 M773 507 H1068" stroke="#e9a09a"/>
    </g>
    <g font-size="63" font-weight="600" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 4.5">
      <text x="783" y="226">Emma</text><text x="783" y="318">Emma</text><text x="783" y="410">Emma</text>
    </g>
  </g>
  <g transform="translate(1080 399) rotate(24)">
    <rect x="-10" y="0" width="20" height="112" rx="4" fill="#f59e0b"/>
    <path d="M-4 12 H3 V112 H-4Z" fill="#ffd16b"/>
    <rect x="-10" y="-10" width="20" height="22" rx="6" fill="#e89387"/>
    <path d="M-10 10 H10 V20 H-10Z" fill="#b4c6bd"/>
    <path d="M-10 112 L0 140 L10 112Z" fill="#e7b97b"/>
    <path d="M-4 129 L0 140 L4 129Z" fill="#1c1917"/>
  </g>
</g>
</svg>`;
}
