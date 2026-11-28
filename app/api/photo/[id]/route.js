// Generates a unique placeholder portrait (SVG) per profile id. No external images needed.
export async function GET(_req, { params }) {
  const id = String(params.id).replace(/[^a-zA-Z0-9]/g, "").slice(0, 12);
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360;
  const h2 = (h + 50) % 360;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="hsl(${h},75%,62%)"/><stop offset="1" stop-color="hsl(${h2},70%,38%)"/>
</linearGradient></defs>
<rect width="600" height="800" fill="url(#g)"/>
<circle cx="300" cy="320" r="110" fill="rgba(255,255,255,.35)"/>
<path d="M90 800c0-170 90-260 210-260s210 90 210 260z" fill="rgba(255,255,255,.35)"/>
</svg>`;
  return new Response(svg, {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" },
  });
}
