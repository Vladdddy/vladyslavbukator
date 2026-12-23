import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

const V_PATH = "M4 6h15l17 54L53 6h7v18L45 94H27z";
const B_PATH =
  "M68 6h29c15 0 24 8 24 21 0 9-4 15-12 18 10 3 15 10 15 21 0 18-11 28-29 28H68zm18 15v17h8c6 0 9-3 9-9s-3-8-9-8zm0 32v26h9c7 0 11-4 11-13s-4-13-11-13z";

export const alt = `${site.name}, ${site.role}`;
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
          background: "#050609",
          color: "#f4f6fa",
        }}
      >
        <svg viewBox="0 0 142 100" width="284" height="200">
          <path d={V_PATH} fill="#f4f6fa" />
          <path d={B_PATH} fill="#f4f6fa" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, letterSpacing: -2, lineHeight: 1.15 }}>
          <span>{site.name}</span>
          <span style={{ color: "#a9c1ff", fontSize: 50 }}>{site.role}</span>
        </div>
      </div>
    ),
    size,
  );
}
