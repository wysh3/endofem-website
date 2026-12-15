import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const alt = "Partner with EndoFem in India.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Clinical Partnership",
    title: ["Partner on our", "first pilot."],
    description: "Seeking gynaecology teams and NABL molecular labs in India.",
  });
}
