import { ImageResponse } from "next/og";

export const alt = "SikarEducationInfo.com - education guides for Sikar";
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 55%, #1e293b 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 600, opacity: 0.9 }}>SikarEducationInfo.com</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, marginTop: 24, maxWidth: 1000 }}>
          Education updates and school guides for Sikar
        </div>
        <div style={{ fontSize: 32, marginTop: 32, opacity: 0.85 }}>
          Schools · Admissions · Student health
        </div>
      </div>
    ),
    size,
  );
}
