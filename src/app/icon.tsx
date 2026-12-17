import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#1f1e1c",
        borderRadius: "8px",
      }}
    >
      <div
        style={{
          width: "12px",
          height: "12px",
          borderRadius: "9999px",
          backgroundColor: "#5c73ec",
        }}
      />
    </div>,
    { ...size }
  );
}
