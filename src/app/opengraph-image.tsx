import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "FX99 APK information hub";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const iconBuffer = await readFile(
    join(process.cwd(), "public/icons/app-icon-512.png"),
  );
  const iconSrc = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(145deg, #070B16 0%, #111827 55%, #4C1D95 120%)",
          color: "white",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconSrc}
          width={120}
          height={120}
          alt=""
          style={{ borderRadius: 28 }}
        />
        <div style={{ marginTop: 36, fontSize: 58, fontWeight: 700 }}>FX99 APK</div>
        <div style={{ marginTop: 18, fontSize: 28, color: "#CBD5E1", maxWidth: 860 }}>
          Independent app information, Android guidance and account help for Pakistan
        </div>
      </div>
    ),
    size,
  );
}
