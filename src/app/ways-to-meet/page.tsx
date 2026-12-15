import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Clinical Science",
  description:
    "Why menstrual fluid beats saliva, bisulfite qMSP DNA methylation, and pre-IVF / secondary amenorrhea protocols.",
  alternates: { canonical: "/ways-to-meet" },
  openGraph: {
    title: "EndoFem Clinical Science",
    description: "Direct uterine effluent vs. salivary miRNA, epigenetic methylation, and IVF pathways.",
    url: "/ways-to-meet",
    type: "article",
  },
};

const sciencePillars = [
  {
    id: "menstrual-vs-saliva",
    name: "Why Menstrual Fluid Beats Saliva",
    definition: "Direct uterine effluent vs. oral/systemic surrogates.",
    body: "Menstrual effluent carries shed EPCAM+ endometrial epithelial and stromal cells directly from the uterine lining. Saliva contains cell-free salivary microRNAs and zero endometrial cells, so it cannot assay Aromatase transcripts or PR-B and HOXA10 promoter methylation, and leading salivary tests require expensive 109-miRNA NGS pipelines.",
    examples: ["EPCAM+ Uterine Cells", "Standard RT-qPCR & qMSP", "Cycle-by-Cycle Repeatable", "No 109-miRNA NGS Cost"],
  },
  {
    id: "epigenetics-ivf",
    name: "Methylation, IVF & Missed Periods",
    definition: "Bisulfite qMSP β-values, local biochemistry, and clinical boundaries.",
    body: "Sodium bisulfite conversion and qMSP quantify promoter methylation (β 0.00–1.00) at PR-B (progesterone resistance) and HOXA10 (endometrial receptivity) alongside local E2/P4 steroid enzymes and inflammatory/ECM transcripts. Subject to prospective validation, this supports pre-IVF assessment, while missed-period (amenorrhea) intervals first rule out pregnancy and endocrine causes before any sampling.",
    examples: ["PR-B β-Value", "HOXA10 Receptivity", "E2 / P4 & Cytokines", "Amenorrhea Safeguard"],
  },
];

export default function ClinicalSciencePage() {
  return (
    <>
      <main id="main-content" className="inner-page">
        <section className="inner-hero">
          <h1 data-reveal-lines>Sample the organ<br /><em>where disease lives.</em></h1>
          <p data-reveal>Menstrual fluid captures shed endometrial tissue, steroid enzymes, and promoter methylation directly at the source.</p>
        </section>

        <section className="ways-stack" data-reveal-group>
          {sciencePillars.map((pillar) => (
            <article
              className="way"
              id={pillar.id}
              key={pillar.id}
            >
              <div className="way-head">
                <h2>{pillar.name}</h2>
              </div>
              <p className="way-definition">{pillar.definition}</p>
              <p className="way-body">{pillar.body}</p>
              <ul className="way-examples">
                {pillar.examples.map((example) => (
                  <li key={example}>{example}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="page-note">
          <h2 data-reveal-lines>Individual markers first.</h2>
          <p data-reveal>Multi-marker modeling will be evaluated strictly inside a prospective, registered STARD cohort.</p>
        </section>
      </main>
      <SiteFooter compact />
    </>
  );
}
