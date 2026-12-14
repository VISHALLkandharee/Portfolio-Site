import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
  Social preview images, rendered once at build time. The fonts are static
  instances of Recursive (the site's typeface) kept in src/fonts, so the build
  never has to fetch anything from the network.
*/

export const ogSize = { width: 1200, height: 630 };

async function loadFonts() {
  const dir = join(process.cwd(), "src", "fonts");
  const [display, mono, text] = await Promise.all([
    readFile(join(dir, "og-display.ttf")),
    readFile(join(dir, "og-mono.ttf")),
    readFile(join(dir, "og-text.ttf")),
  ]);
  return [
    { name: "Display", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Mono", data: mono, weight: 500 as const, style: "normal" as const },
    { name: "Text", data: text, weight: 400 as const, style: "normal" as const },
  ];
}

export async function renderOgImage({
  top,
  title,
  subtitle,
  bottom,
}: {
  top: string;
  title: string;
  subtitle?: string;
  bottom: string;
}) {
  const titleSize = title.length > 48 ? 72 : title.length > 24 ? 88 : 128;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17183f",
          color: "#ffffff",
          padding: "68px 80px 64px",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Mono", fontSize: 28, color: "#9598ba" }}>{top}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Display",
              fontSize: titleSize,
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", marginTop: 24, fontFamily: "Text", fontSize: 40, color: "#ececf6" }}>{subtitle}</div>
          ) : null}
        </div>
        <div style={{ display: "flex", alignItems: "center", fontFamily: "Text", fontSize: 30, color: "#babcd8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, background: "#ff8a7e", marginRight: 18 }} />
          {bottom}
        </div>
      </div>
    ),
    { ...ogSize, fonts: await loadFonts() },
  );
}
