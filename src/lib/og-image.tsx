import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Shared social card. `title` carries the page's voice; `eyebrow` names the
 * section so a shared inner page is identifiable at a glance.
 */
export function renderOgImage({
  title,
  eyebrow,
  description,
}: {
  /** Pass an array to control where the headline breaks. */
  title: string | string[];
  eyebrow?: string;
  description?: string;
}) {
  const titleLines = Array.isArray(title) ? title : [title];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px 58px",
          background:
            "linear-gradient(180deg, #8e2342 0%, #5e1429 42%, #3b0b1a 72%, #1e050d 100%)",
          fontFamily: "Inter",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* ImageResponse renders plain image elements; use the same transparent
            app icon as the browser and installed app identity. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://endofem.vercel.app/assets/endofem-app-icon.png"
          width="278"
          height="278"
          alt=""
          style={{
            position: "absolute",
            right: 78,
            top: 176,
            width: 278,
            height: 278,
            objectFit: "contain",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              color: "#fff",
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.045em",
            }}
          >
            endofem
          </span>
          {eyebrow ? (
            <span
              style={{
                color: "rgba(255,255,255,0.72)",
                fontSize: 18,
                letterSpacing: "0.01em",
              }}
            >
              {eyebrow}
            </span>
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {titleLines.map((line) => (
              <div
                key={line}
                style={{
                  color: "#fff",
                  fontSize: 78,
                  fontWeight: 560,
                  letterSpacing: "-0.05em",
                  lineHeight: 1.06,
                  display: "flex",
                }}
              >
                {line}
              </div>
            ))}
          </div>
          {description ? (
            <div
              style={{
                marginTop: 26,
                color: "rgba(255,255,255,0.82)",
                fontSize: 24,
                letterSpacing: "-0.02em",
                lineHeight: 1.32,
                display: "flex",
              }}
            >
              {description}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            color: "rgba(255,255,255,0.62)",
            fontSize: 18,
            letterSpacing: "-0.01em",
          }}
        >
          <span>endofem.vercel.app</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
