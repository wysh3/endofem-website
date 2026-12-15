import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page could not be found. Return to EndoFem.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <main className="not-found" id="main-content">
        <div>
          <h1>This page<br /><em>isn&apos;t here.</em></h1>
          <p>The link may have moved. Return to the EndoFem clinical overview.</p>
          <Link className="primary-button" href="/">Back to EndoFem</Link>
        </div>
      </main>
      <SiteFooter compact />
    </>
  );
}
