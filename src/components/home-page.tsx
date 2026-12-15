import Link from "next/link";
import { HeroCopy } from "./hero-copy";
import { HeroScene } from "./hero-scene";
import { SiteFooter } from "./site-footer";

const pillars = [
  {
    name: "4-Layer Dry-Matrix Strip",
    description:
      "Placed on any sanitary pad on Day 1–2. Hypoallergenic filtration, ambient nuclease stabilization (up to 37°C), polymer inhibitor barrier, and sealed moisture-barrier return, with no cold chain or vaginal insertion.",
    href: "/how-it-works",
    symbol: "buddy",
  },
  {
    name: "5-Biomarker NABL Assay",
    description:
      "Dual-aliquot RT-qPCR (Aromatase, TIMP2, AKR1C2) and bisulfite qMSP (PR-B, HOXA10 methylation) on standard accredited lab instruments, gated by EPCAM cellularity and IPC inhibition controls.",
    href: "/ways-to-meet",
    symbol: "community",
  },
];

const loop = [
  {
    name: "At-Home Collection",
    description: "Wear the 4-layer strip on a sanitary pad for 2–4 hours during Day 1–2 flow and air-dry for 15 minutes.",
  },
  {
    name: "Ambient Return",
    description: "Seal in the desiccant foil pouch and ship via standard courier, protected from commercial pad SAP and humidity.",
  },
  {
    name: "Quality-Gated PCR",
    description: "NABL partner labs verify EPCAM (Ct ≤ 32.0) and IPC (ΔCt ≤ 0.5) before reporting exact 2−ΔΔCt and β-value units.",
  },
  {
    name: "Physician Decision",
    description: "Longitudinal T0 → T1 → T2 trend graphs with ±MDC bands support, never replace, the gynecologist’s clinical judgment.",
  },
];

export function HomePage() {
  return (
    <>
      <main className="home-main" id="main-content">
        <section className="hero" id="top">
          <HeroCopy />
          <HeroScene />
        </section>

        <section className="home-overview" id="how">
          <div className="overview-heading">
            <h2 data-reveal-lines>Two pillars.<br /><em>Built for real-world labs.</em></h2>
          </div>

          <div className="meeting-formats" id="ways" data-reveal-group>
            {pillars.map((pillar) => (
              <Link className="meeting-format" href={pillar.href} key={pillar.name}>
                <h3>{pillar.name}</h3>
                <p>{pillar.description}</p>
                <span className={`format-symbol format-symbol-${pillar.symbol}`} aria-hidden="true">
                  <i /><i /><i />
                </span>
              </Link>
            ))}
          </div>

          <div className="meeting-loop" data-reveal>
            <p className="meeting-loop-copy">Direct uterine tissue.<br /><em>Not oral surrogates or cold-chain tubes.</em></p>
          </div>
        </section>

        <section className="home-loop" aria-labelledby="loop-title">
          <div className="section-heading">
            <h2 id="loop-title" data-reveal-lines>Four gated steps.<br /><em>From pad to physician.</em></h2>
          </div>
          <ol className="loop-steps" data-reveal-group>
            {loop.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-trust">
          <div className="trust-copy">
            <h2 data-reveal-lines>Physical measurements.<br /><em>Physician-directed care.</em></h2>
            <p data-reveal>
              We do not claim a validated composite diagnostic index today. EndoFem reports standardized physical units while advancing through CLSI analytical and STARD clinical validation.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
