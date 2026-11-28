import { ImageResponse } from "next/og";

export const alt = "Moni Kumari — Software Engineering & Applied AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c0c0e", color: "#f4f4f5", padding: 80, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a1a1aa" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#7cc7d3" }} />
          Open to 2027 internships
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>Moni Kumari</div>
          <div style={{ fontSize: 38, color: "#a1a1aa", marginTop: 20, lineHeight: 1.3, maxWidth: 940 }}>
            Software that holds up outside the demo — production SaaS, a SQL engine from scratch, and AI systems measured before they’re trusted.
          </div>
        </div>
        <div style={{ display: "flex", gap: 36, fontSize: 24, color: "#8b8b94" }}>
          <span>UniTrack</span><span>Quarry</span><span>RetryRight</span><span>Debug Squad</span><span>goIRL</span>
        </div>
      </div>
    ),
    size,
  );
}
