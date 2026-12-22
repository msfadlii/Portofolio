import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const runtime = "edge";
export const alt = "Portofolio";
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
          padding: 80,
          background: "linear-gradient(135deg, #0b0b0f 0%, #1e1b4b 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#a5b4fc" }}>Portofolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800 }}>
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#c7d2fe", marginTop: 16 }}>
            {siteConfig.role}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#94a3b8" }}>
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}