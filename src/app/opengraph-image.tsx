import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.identity}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#ffffff",
          color: "#1c1d20",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, opacity: 0.6 }}>
          <span>{profile.name.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>I BUILD</div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>WEB SYSTEMS</div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>& TRAIN MODELS</div>
          <div style={{ width: 120, height: 6, background: "#455ce9", marginTop: 28 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, opacity: 0.8 }}>
          <span>Computer Science & Engineering · Nepal Engineering College</span>
          <span>President · IEEE nec Student Branch</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
