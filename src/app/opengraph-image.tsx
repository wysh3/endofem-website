import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "EndoFem: Menstrual dry-matrix strip & 5-biomarker assay.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    title: ["Menstrual blood,", "not guesswork."],
    description: "4-layer ambient dry-matrix strip & standardized 5-biomarker PCR panel.",
  });
}
