import { ImageResponse } from "next/og";

export const alt = "SmartCity Loan Advisory: the smart way home. Local Canberra mortgage brokers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(180deg,#01030b 0%,#081030 60%,#251c49 100%)", color: "#eef0fa", position: "relative" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#ffb547" }}>SMARTCITY LOAN ADVISORY</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 1, letterSpacing: -2 }}>The smart way home.</div>
          <div style={{ fontSize: 34, marginTop: 24, color: "#c3c8de" }}>Local Canberra mortgage brokers · 5.0 on Google · 23 lenders</div>
        </div>
        <svg width="1200" height="160" viewBox="0 0 1200 160" style={{ position: "absolute", left: 0, bottom: 0 }}>
          <path d="M0 110 Q200 70 380 100 T760 90 T1200 80 L1200 160 L0 160Z" fill="#0f1433" />
          <path d="M860 160 Q900 40 960 30 Q1020 40 1060 160Z" fill="#0b0f29" />
          <rect x="957" y="-30" width="6" height="64" fill="#2b3150" />
          <rect x="944" y="0" width="32" height="6" rx="3" fill="#d9ecff" />
          <rect x="0" y="130" width="1200" height="8" fill="#1e2d63" />
        </svg>
      </div>
    ),
    size,
  );
}
