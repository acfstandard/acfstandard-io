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
  // Le vrai logo de l'ACF, pas le bouclier
  const octets = new Uint8Array(await (await fetch(new URL("../public/acf-logo-barre.png", import.meta.url))).arrayBuffer());
  const logo = `data:image/png;base64,${btoa(octets.reduce((t, o) => t + String.fromCharCode(o), ""))}`;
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
          <img src={logo} height={64} width={471} alt="" />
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
