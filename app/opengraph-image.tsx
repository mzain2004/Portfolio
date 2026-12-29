import { ImageResponse } from "next/og";
import { star } from "@/components/tile";

export const dynamic = "force-static";
export const alt = "Muhammad Zain, founder of PhishSlayer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TILE = 126;

export default function OgImage() {
  const centres = [0, 1, 2].flatMap((x) => [0, 1, 2, 3, 4].map((y) => [(x + 0.5) * TILE, (y + 0.5) * TILE]));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4f8fa", color: "#17409a" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 64 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 124, lineHeight: 0.95, letterSpacing: -5 }}>
            <span>Muhammad</span>
            <span>Zain</span>
          </div>
          <div style={{ marginTop: 34, fontSize: 36, color: "#0e2457" }}>Founder of PhishSlayer</div>
        </div>
        <svg width={3 * TILE} height="630" style={{ background: "#17409a" }}>
          {centres.map(([x, y]) => <path key={`${x} ${y}`} d={star(x, y, TILE / 2)} fill="#22a6b8" stroke="#f4f8fa" strokeWidth="5" />)}
          {centres.map(([x, y]) => <path key={`${x} ${y}`} d={star(x, y, TILE / 4)} fill="#f4f8fa" />)}
        </svg>
      </div>
    ),
    size,
  );
}
