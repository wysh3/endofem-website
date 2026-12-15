import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "EndoFem Validation & Safety: Physician-directed decision support.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Validation & Safety",
    title: ["Evidence first.", "Physician always."],
    description: "3-phase CLSI & STARD validation blueprint with ±MDC longitudinal tracking.",
  });
}
