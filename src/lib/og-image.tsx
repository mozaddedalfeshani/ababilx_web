import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

const OG_FOLDER = path.join(process.cwd(), "assets", "og");

export async function readOgPicture(name: string): Promise<string> {
  const picture = await readFile(path.join(OG_FOLDER, `${name}.png`));
  return `data:image/png;base64,${picture.toString("base64")}`;
}

interface OgCardInput {
  name: string;
  headline: string;
  background: string;
  /** Pictures as data URIs. One is drawn large, several as a flock. */
  pictures: string[];
}

/** The picture shown when a link to the site is shared. */
export async function renderOgCard({ name, headline, background, pictures }: OgCardInput) {
  const mark = await readOgPicture("company-mark");
  const pictureWidth = pictures.length > 1 ? 150 : 440;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: 64, background, color: "#0c0d10" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 580, height: "100%" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} width={92} height={95} alt="" />
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 32 }}>{name}</div>
            <div style={{ fontSize: 58, lineHeight: 1.08, letterSpacing: -2 }}>{headline}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 28, width: 440 }}>
          {pictures.map((picture, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={index} src={picture} width={pictureWidth} alt="" />
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
