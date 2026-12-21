import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"

export const size = { width: 64, height: 64 }
export const contentType = "image/png"

export default async function Icon() {
  const logo = await readFile(path.join(process.cwd(), "public/mayhem-labo.png"))

  // Frame just the dragon's head at browser-tab size.
  return new ImageResponse(
    <div style={{ display: "flex", ...size, background: "white", borderRadius: 12, overflow: "hidden" }}>
      <img
        src={`data:image/png;base64,${logo.toString("base64")}`}
        alt=""
        width={162}
        height={111}
        style={{ position: "absolute", left: -71, top: 4 }}
      />
    </div>,
    size,
  )
}
