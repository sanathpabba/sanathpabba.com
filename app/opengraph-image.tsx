import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#fff",
        background: "#0f1b2d",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 96,
          height: 96,
          borderRadius: 12,
          background: "#1d3b5f",
          border: "2px solid #c9a45f",
          fontSize: 44,
          fontWeight: 800,
        }}
      >
        SP
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -1 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 38, opacity: 0.85, marginTop: 12 }}>
          {`${site.role} · Capital Markets`}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 28,
          color: "#c9a45f",
        }}
      >
        <div style={{ width: 60, height: 2, background: "#c9a45f" }} />
        sanathpabba.com
      </div>
    </div>,
    size,
  );
}
