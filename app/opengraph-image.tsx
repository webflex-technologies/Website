import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 70, background: "#10110e", color: "#f3efe4" }}>
      <div style={{ fontSize: 40 }}>WebFlex</div>
      <div style={{ fontSize: 120 }}>From ideas to impact.</div>
    </div>, size);
}
