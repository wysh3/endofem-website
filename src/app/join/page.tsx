import type { Metadata } from "next";
import Image from "next/image";
import { PilotForm } from "@/components/pilot-form";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Partner with EndoFem",
  description:
    "Collaborate with EndoFem on CLSI analytical stability and STARD clinical validation in India.",
  alternates: { canonical: "/join" },
  openGraph: {
    title: "Partner with EndoFem",
    description: "Seeking gynaecology teams and NABL molecular labs in India.",
    url: "/join",
  },
};

export default function JoinPage() {
  return (
    <>
      <main id="main-content" className="join-page">
        <div className="join-copy">
          <h1 data-reveal-lines>Partner on our<br /><em>first clinical pilot.</em></h1>
          <p>We are seeking gynaecology teams, IVF specialists, and NABL-accredited molecular labs in India to evaluate the 4-layer strip and 5-biomarker panel.</p>
          <PilotForm />
          <small>India · Pre-Clinical &amp; STARD Validation</small>
        </div>
        <div className="join-object" aria-hidden="true">
          <Image
            src="/assets/endofem-hero.webp"
            alt=""
            width={1024}
            height={1024}
            sizes="(max-width: 600px) 135vw, (max-width: 900px) 100vw, min(900px, 68vw)"
          />
        </div>
      </main>
      <SiteFooter compact />
    </>
  );
}
