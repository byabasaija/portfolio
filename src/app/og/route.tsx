import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import config from "@/config";

export const runtime = "nodejs";

const WIDTH = 1200;
const HEIGHT = 630;
const INK = "#414141";
const SOFT = "#6e6e6e";
const PANEL = "#f6f6f6";

const asset = (path: string) => readFile(join(process.cwd(), "public", path));

/**
 * Link-preview card (Open Graph / Twitter), in the site's style:
 * the headshot on the left, a grey panel with type on the right.
 * `/og` shows name and role; `/og?title=...` shows a post or project title.
 */
export async function GET(req: NextRequest) {
  const title = req.nextUrl.searchParams.get("title")?.slice(0, 120);
  const [black, extraBold, mono, photo] = await Promise.all([
    asset("fonts/CreatoDisplay-Black.otf"),
    asset("fonts/CreatoDisplay-ExtraBold.otf"),
    asset("fonts/ChivoMono-Medium.woff"),
    asset("images/hero.jpg"),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const site = config.siteURL.replace(/^https?:\/\//, "");
  const [first, ...rest] = config.author.split(" ");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: PANEL }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={420}
          height={HEIGHT}
          style={{ width: 420, height: HEIGHT, objectFit: "cover", objectPosition: "50% 30%" }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "56px 64px",
            color: INK,
          }}
        >
          <div style={{ display: "flex", fontFamily: "Chivo Mono", fontSize: 22, color: SOFT }}>
            {site}
          </div>
          {title ? (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: "Creato Display",
                  fontWeight: 800,
                  fontSize: title.length > 60 ? 52 : 64,
                  lineHeight: 0.95,
                  letterSpacing: "-0.035em",
                  textTransform: "uppercase",
                }}
              >
                {title}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 28,
                  fontFamily: "Chivo Mono",
                  fontSize: 22,
                  color: SOFT,
                  textTransform: "uppercase",
                }}
              >
                {config.author} · {config.role}
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: "Creato Display",
                  fontWeight: 900,
                  fontSize: 104,
                  lineHeight: 0.86,
                  letterSpacing: "-0.04em",
                  textTransform: "uppercase",
                }}
              >
                <span>{first}</span>
                <span>{rest.join(" ")}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 26,
                  fontFamily: "Chivo Mono",
                  fontSize: 30,
                  textTransform: "uppercase",
                }}
              >
                {config.role}
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Creato Display", data: black, weight: 900, style: "normal" },
        { name: "Creato Display", data: extraBold, weight: 800, style: "normal" },
        { name: "Chivo Mono", data: mono, weight: 500, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, immutable" },
    },
  );
}
