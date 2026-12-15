import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "4-layer ambient dry-matrix strip architecture, Stage 1 to Stage 2 bio-pad progression, and quality-gated 5-biomarker PCR.",
  alternates: { canonical: "/how-it-works" },
  openGraph: {
    title: "How EndoFem works",
    description: "4-layer dry-matrix strip to quality-gated NABL PCR.",
    url: "/how-it-works",
    type: "article",
  },
};

const layers = [
  [
    "Layer 1 · Top Contact & Filtration",
    "Hypoallergenic, dye- and fragrance-free non-woven sheet that filters coarse clots while admitting shed endometrial epithelial and stromal cells.",
  ],
  [
    "Layer 2 · Ambient Stabilization & Lysis",
    "Dry matrix impregnated with RNase/DNase-inhibiting stabilizing salts and buffers that lyse cells on contact and preserve RNA/DNA up to 37°C.",
  ],
  [
    "Layer 3 · Polymer & Inhibitor Barrier",
    "Inert barrier isolating the capture matrix from commercial pad superabsorbent polymers (SAP), fragrances, and adhesives that poison PCR.",
  ],
  [
    "Layer 4 · Moisture Barrier & Pouch",
    "Prevents garment strike-through and seals dried nucleic acids inside a desiccant-lined pouch for standard ambient courier return.",
  ],
];

const markers = [
  ["EPCAM Gate", "Raw Ct ≤ 32.0 cycles — confirms shed endometrial epithelial cells vs. dilute peripheral blood (else Retest)."],
  ["IPC Gate", "ΔCt ≤ 0.5 cycles — verifies extraction efficiency and zero pad-polymer inhibition (else Retest)."],
  ["Aromatase (CYP19A1)", "RT-qPCR fold-change (2−ΔΔCt): 0.50–1.63 ref; > 1.63 elevated local estrogen synthesis."],
  ["TIMP2 & AKR1C2", "RT-qPCR fold-change (2−ΔΔCt): TIMP2 < 0.75 suppressed remodeling; AKR1C2 > 1.40 elevated progesterone catabolism."],
  ["PR-B & HOXA10", "Bisulfite qMSP methylation β-value (0.00–1.00): PR-B > 0.65 resistance; HOXA10 > 0.20 impaired receptivity."],
];

export default function HowItWorksPage() {
  return (
    <>
      <main id="main-content" className="inner-page">
        <section className="inner-hero">
          <h1 data-reveal-lines>Four layers.<br /><em>Zero cold chain.</em></h1>
          <p data-reveal>Stage 1 validates an add-on strip on existing pads; Stage 2 integrates the stabilized capture zone into a dedicated bio-pad.</p>
        </section>

        <section className="flow-list" data-reveal-group>
          {layers.map(([title, description], index) => (
            <article key={title}>
              <span className="flow-step" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="tabs-section">
          <div className="section-heading">
            <h2 data-reveal-lines>Quality-gated<br /><em>physical units.</em></h2>
            <p data-reveal>Every sample clears EPCAM and IPC gates before individual RT-qPCR and bisulfite qMSP values are reported.</p>
          </div>
          <dl className="tabs-list" data-reveal-group>
            {markers.map(([name, description]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="page-note">
          <h2 data-reveal-lines>Built for existing NABL PCR instruments.</h2>
          <p data-reveal>No proprietary analyzers. Standard RT-qPCR and methylation-specific PCR workflows.</p>
        </section>
      </main>
      <SiteFooter compact />
    </>
  );
}
