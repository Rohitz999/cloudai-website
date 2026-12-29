import { ImageResponse } from "next/og";
import { site } from "@/lib/config";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 80, background: "#1e40af", color: "white" }}><div style={{ fontSize: 80 }}>{site.name}</div><div style={{ fontSize: 40, color: "#dbeafe" }}>{site.tagline}</div></div>, size);
}
