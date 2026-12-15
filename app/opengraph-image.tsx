import { ImageResponse } from "next/og";

export const alt = "Design Resource Vault: curated design references, indexed for daily work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Colors mirror the warm paper tokens in app/globals.css (ImageResponse cannot read CSS variables).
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
          padding: 80,
          background: "#F7F4EE",
          color: "#1F1B16",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#5E554A" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 10,
              background: "#1F1B16",
              color: "#F7F4EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
            }}
          >
            V
          </div>
          Design Resource Vault
        </div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.06, letterSpacing: "-0.025em", maxWidth: 960 }}>
          Curated design references, indexed for daily work
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 26, color: "#6E6559" }}>
          <span style={{ color: "#C2410C" }}>22 design taxonomies</span>
          <span>UI systems · motion · typography · interaction</span>
        </div>
      </div>
    ),
    size
  );
}
