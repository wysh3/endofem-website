import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "How EndoFem works: 4-layer strip to quality-gated PCR.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "How it works",
    title: ["Four layers.", "Zero cold chain."],
    description: "Stage 1 add-on strip to Stage 2 bio-pad, gated by EPCAM and IPC.",
  });
}
