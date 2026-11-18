import { ImageResponse } from "next/og";

// Social share card. Uses route typography, not the logo (logo must not be redrawn).
// TODO: swap for a designed card with the supplied logo once available.
export const alt = "123Flights — flights from the UK to Africa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#061d34",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>123Flights</div>
        <div style={{ display: "flex", alignItems: "center", gap: 40, fontSize: 168, fontWeight: 700 }}>
          <span>LHR</span>
          <div style={{ display: "flex", flex: 1, height: 8, background: "#c8ec3c", borderRadius: 4 }} />
          <span>LOS</span>
        </div>
        <div style={{ display: "flex", fontSize: 44 }}>Flights from the UK to Africa. Travel Made Easy.</div>
      </div>
    ),
    size,
  );
}
