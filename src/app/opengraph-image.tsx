import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

// Default share image (WhatsApp / LinkedIn / X par link preview). Har page iska use karta hai,
// jab tak uska apna opengraph-image na ho (blog posts ka apna hai).
// Note: default font mein ₹ nahi hota, isliye image mein price nahi likha.
export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(path.join(process.cwd(), "public/images/nds-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#14120b",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(59,140,255,0.38), rgba(20,18,11,0) 55%)",
          color: "#fafaf9",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={72} height={72} alt="" style={{ borderRadius: 16 }} />
          <div style={{ marginLeft: 20, fontSize: 36, fontWeight: 700 }}>{SITE.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1 }}>Custom websites</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.1, color: "#5aa2ff" }}>
            &amp; web apps
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#a8a29e" }}>
            Campus portals · Business sites · PWAs — built by {SITE.founder}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
          <div style={{ color: "#a8a29e" }}>Free consultation on WhatsApp</div>
          <div style={{ color: "#5aa2ff", fontWeight: 700 }}>
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}