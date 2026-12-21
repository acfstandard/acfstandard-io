import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ACF developer documentation: acf-mcp, the official MCP server of ACF";

// Couleurs de la maquette acfstandard.com (nuit et or)
const NUIT = "#050c1a";
const NAVY = "#0d1f3c";
const OR = "#c9a84c";
const OR_VIF = "#e8c96a";
const GRIS = "#bac7db";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: NUIT,
          backgroundImage: `radial-gradient(circle at 78% 18%, ${NAVY} 0%, ${NUIT} 62%)`,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div style={{ display: "flex", position: "relative", width: "64px", height: "64px" }}>
            <svg width="64" height="64" viewBox="0 0 100 100">
              <path d="M50 5 L90 18 L90 50 Q90 80 50 95 Q10 80 10 50 L10 18 Z" fill="#0E1F3D" stroke={OR} strokeWidth="4" />
              <path d="M50 12 L84 23 L84 50 Q84 76 50 88 Q16 76 16 50 L16 23 Z" fill="none" stroke={OR_VIF} strokeWidth="1" opacity="0.5" />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: "4px",
                fontSize: "17px",
                fontWeight: 800,
              }}
            >
              ACF
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "24px", fontWeight: 700, lineHeight: 1.1 }}>
            <span>Agentic Commerce</span>
            <span>Framework</span>
          </div>
          <span style={{ marginLeft: "18px", paddingLeft: "22px", borderLeft: "1px solid rgba(255,255,255,0.2)", fontSize: "24px", color: GRIS }}>
            Documentation
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <h1 style={{ fontSize: "84px", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.025em", margin: 0 }}>
            Plug your AI agents
            <br />
            into the ACF doctrine.
          </h1>
          <p style={{ fontSize: "28px", lineHeight: 1.4, color: GRIS, margin: "28px 0 0", maxWidth: "860px" }}>
            acf-mcp is the official MCP server of ACF, the governance framework for AI agents.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "28px",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            fontSize: "22px",
            color: GRIS,
          }}
        >
          <span>acfstandard.io</span>
          <span style={{ color: OR_VIF }}>npx -y acf-mcp</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
