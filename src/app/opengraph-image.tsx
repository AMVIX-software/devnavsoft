import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site.config";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#f3f2ef",
        color: "#1f1e1c",
        padding: "72px",
        fontFamily: "sans-serif",
        backgroundImage:
          "linear-gradient(to right, rgba(31,30,28,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,30,28,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          fontSize: "24px",
          fontWeight: 600,
          letterSpacing: "0.14em",
        }}
      >
        <div
          style={{
            width: "18px",
            height: "18px",
            borderRadius: "4px",
            backgroundColor: "#1f1e1c",
            border: "3px solid #1d44b8",
          }}
        />
        <span>{siteConfig.shortName}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: "880px" }}>
        <div
          style={{
            fontSize: "64px",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            fontWeight: 400,
          }}
        >
          Engineering Ideas into Digital Reality.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "24px",
            fontSize: "26px",
            lineHeight: 1.45,
            color: "#4e4c47",
          }}
        >
          {`${siteConfig.tagline} — Software Engineering, Applied AI, IoT & Technical Education.`}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: "1px solid #d6d2c8",
          paddingTop: "24px",
          fontSize: "18px",
          color: "#76736d",
        }}
      >
        <span>{siteConfig.name}</span>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#1d44b8",
            }}
          />
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#e48a17",
            }}
          />
        </div>
      </div>
    </div>,
    { ...size }
  );
}
