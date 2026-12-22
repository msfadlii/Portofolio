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
          background: "#120f0d",
          color: "#f3eee4",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#ee8a63" }}>Portofolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 700 }}>
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", fontSize: 40, color: "#b9b0a2", marginTop: 16 }}>
            {siteConfig.role}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#8d857a" }}>
          {siteConfig.location}
        </div>
      </div>
    ),
    { ...size }
  );
}