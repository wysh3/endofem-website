import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Validation & Safety",
  description:
    "Physician-directed decision support, longitudinal ±MDC trend graphs, and our 3-phase CLSI & STARD validation roadmap.",
  alternates: { canonical: "/trust" },
  openGraph: {
    title: "EndoFem Validation & Safety",
    description: "No unvalidated composite score. Physician-directed care and 3-phase CLSI/STARD roadmap.",
    url: "/trust",
    type: "article",
  },
};

const principles = [
  [
    "No unvalidated composite score",
    "We do not claim a validated composite diagnostic index or automated cutoff today. Reports present individual physical units (2−ΔΔCt and β-values).",
  ],
  [
    "Why the physician decides",
    "Ultrasound, MRI, laparoscopy, and VAS pain scores each have blind spots. EndoFem provides an objective molecular window alongside imaging and exam.",
  ],
  [
    "Longitudinal ±MDC bands",
    "Month-by-month T0 → T1 → T2 trend graphs plot individual markers with shaded Minimum Detectable Change bands so assay noise is never mistaken for biological shift.",
  ],
  [
    "Never delay referral",
    "Aligned with NICE NG73 and ESHRE (2022) guidance: an investigational result must never delay specialist referral or clinical care.",
  ],
];

const roadmap = [
  ["Phase 1 · CLSI Stability", "Verify ambient strip stability up to 37°C, pad SAP/fragrance interference clearance, and ICC/MDC repeatability across lots and operators."],
  ["Phase 2 · STARD Cohort (N = 150)", "Prospective multi-center blinded study against surgical/histopathology or expert MRI truth with symptomatic non-endo controls (PCOS, fibroids, adenomyosis)."],
  ["Phase 3 · Longitudinal & IEC", "Track paired T0–T1 therapy and pre-IVF cohorts using linear mixed-effects models under IEC approval and clinical trial registration."],
  ["Locked 70/30 Modeling", "Evaluate individual markers first; test any regularized multi-marker model strictly via locked 70% derivation / 30% held-out validation splits."],
  ["Quality-Gated Retests", "Invalid EPCAM (Ct > 32.0) or IPC (ΔCt > 0.5) samples trigger an automatic Repeat Collection rather than a forced binary call."],
  ["Amenorrhea Protocol", "No strip sampling during missed-period intervals; pregnancy and endocrine workups come first."],
];

export default function ValidationPage() {
  return (
    <>
      <main id="main-content" className="inner-page">
        <section className="inner-hero">
          <h1 data-reveal-lines>Evidence first.<br /><em>Physician always.</em></h1>
          <p data-reveal>Every claim is bounded by analytical repeatability, prospective blinding, and clinical governance.</p>
        </section>

        <section className="principles-list" data-reveal-group>
          {principles.map(([title, description]) => (
            <article key={title}>
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className="controls-section">
          <div className="section-heading">
            <h2 data-reveal-lines>Three-phase<br /><em>validation blueprint.</em></h2>
            <p data-reveal>From CLSI benchtop repeatability to STARD clinical truth.</p>
          </div>
          <ul className="controls-grid" data-reveal-group>
            {roadmap.map(([name, description]) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="safety-note">
          <h2 data-reveal-lines>Clear about current status.</h2>
          <p data-reveal>EndoFem is currently in pre-clinical development and clinical-lab partnership formation in India. No clinical diagnostic test is commercially available yet.</p>
        </section>
      </main>
      <SiteFooter compact />
    </>
  );
}
