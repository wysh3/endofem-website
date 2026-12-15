import Link from "next/link";

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  return (
    <footer className={`site-footer${compact ? " site-footer-compact" : ""}`}>
      {!compact ? (
        <div className="footer-invite">
          <div>
            <p>India · Pre-Clinical &amp; STARD Pilot</p>
            <h2>Physician-directed molecular clarity.</h2>
          </div>
          <Link className="footer-cta" href="/join">Partner with us</Link>
        </div>
      ) : null}

      <Link className="footer-wordmark" href="/" aria-label="EndoFem home">endofem</Link>

      <div className="footer-base">
        <span>© {new Date().getFullYear()} EndoFem</span>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/how-it-works">How it Works</Link>
          <Link href="/ways-to-meet">Clinical Science</Link>
          <Link href="/trust">Validation</Link>
        </nav>
        <span>Research &amp; Clinical Evaluation · India</span>
      </div>
    </footer>
  );
}
