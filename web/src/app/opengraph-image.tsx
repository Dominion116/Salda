import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { colors } from "@/design/tokens";

/*
 * The link preview shown on Discord, X, DoraHacks and chat apps. Rendered once at build time: the text is drawn
 * in Inter over the illustration in public/brand/og-bg.png, which has none of its own.
 */

export const alt = "Salda: three shops owe each other 15.00, and 2.00 settles all of it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const color = (name: string) => colors.find((token) => token.name === name)?.hex ?? "";

export default async function OpenGraphImage() {
  const [mark, bg, regular, semibold] = await Promise.all([
    readFile(join(process.cwd(), "public/brand/salda-mark.png")),
    readFile(join(process.cwd(), "public/brand/og-bg.png")),
    readFile(join(process.cwd(), "src/assets/fonts/inter-latin-400.woff")),
    readFile(join(process.cwd(), "src/assets/fonts/inter-latin-600.woff")),
  ]);
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  const bgSrc = `data:image/png;base64,${bg.toString("base64")}`;

  const stat = (value: string, label: string, accent = false) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div
        style={{
          display: "flex",
          fontSize: 44,
          fontWeight: 600,
          letterSpacing: -1.5,
          color: accent ? color("primary") : color("ink-strong"),
        }}
      >
        {value}
      </div>
      <div style={{ display: "flex", fontSize: 18, color: color("ink-subtle") }}>{label}</div>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 68px",
          background: color("canvas"),
          color: color("ink-strong"),
          fontFamily: "Inter",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgSrc}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630 }}
        />

        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markSrc} alt="" width={44} height={44} />
            <div style={{ display: "flex", fontSize: 34, fontWeight: 600, letterSpacing: -1 }}>Salda</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              padding: "6px 14px",
              borderRadius: 999,
              border: `1px solid ${color("hairline-strong")}`,
              background: "rgba(250, 250, 250, 0.85)",
              color: color("ink"),
            }}
          >
            QDay Aevum testnet
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 18, maxWidth: 590 }}>
          <div style={{ display: "flex", fontSize: 60, fontWeight: 600, lineHeight: 1.04, letterSpacing: -2.2 }}>
            Clear debts in a circle. Pay only the difference.
          </div>
          <div style={{ display: "flex", fontSize: 24, lineHeight: 1.35, color: color("ink") }}>
            Salda cancels mutual invoices in a group of businesses and settles the net in one transaction.
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            gap: 44,
            maxWidth: 590,
            paddingTop: 22,
            borderTop: `1px solid ${color("hairline")}`,
          }}
        >
          {stat("15.00", "owed between shops")}
          {stat("2.00", "settles all of it", true)}
          {stat("12.00", "cleared with no cash")}
        </div>
      </div>
    ),
    {
      ...size,
      // The site's own font, so the preview matches the page; the built-in font has no semibold weight.
      fonts: [
        { name: "Inter", data: regular, weight: 400, style: "normal" },
        { name: "Inter", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
