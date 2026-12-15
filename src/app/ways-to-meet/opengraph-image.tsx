import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "EndoFem Clinical Science: Why menstrual fluid beats saliva.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Clinical Science",
    title: ["Sample the organ", "where disease lives."],
    description: "Direct EPCAM+ uterine effluent, bisulfite qMSP, and pre-IVF pathways.",
  });
}
