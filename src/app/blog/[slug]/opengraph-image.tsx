import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getAllPosts, getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";

// Har blog post ki apni share image: post ka title + tag. Naya .mdx post = image apne aap.
export const alt = `${SITE.name} blog`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? `${SITE.name} Blog`;
  const tag = post?.tags[0];

  const logo = await readFile(path.join(process.cwd(), "public/images/nds-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  // Lamba title chhote font mein, taaki image mein fit ho
  const fontSize = title.length > 70 ? 52 : title.length > 45 ? 62 : 72;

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
            "radial-gradient(circle at 90% 5%, rgba(59,140,255,0.38), rgba(20,18,11,0) 55%)",
          color: "#fafaf9",
        }}
      >
        <div style={{ display: "flex" }}>
          {tag ? (
            <div
              style={{
                display: "flex",
                padding: "8px 20px",
                borderRadius: 999,
                border: "2px solid rgba(90,162,255,0.5)",
                color: "#8dbcff",
                fontSize: 24,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
              }}
            >
              {tag}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", fontSize, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={56} height={56} alt="" style={{ borderRadius: 12 }} />
            <div style={{ marginLeft: 16, fontSize: 28, fontWeight: 700 }}>{SITE.name}</div>
          </div>
          <div style={{ fontSize: 24, color: "#5aa2ff", fontWeight: 700 }}>
            {SITE.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}