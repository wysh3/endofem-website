export const SITE_URL = "https://endofem.vercel.app";

export const SITE_NAME = "EndoFem";

export const SITE_TAGLINE = "A menstrual dry-matrix strip for physician-directed endometriosis triage.";

export const SITE_DESCRIPTION =
  "Standardized 5-biomarker menstrual fluid assay on a 4-layer ambient dry-matrix strip, designed for gynecologists and NABL-accredited laboratories in India.";

export const CONTACT_EMAIL = "hello@endofem.in";

/** Structured data served on every page, so search engines resolve the brand. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "MedicalWebPage",
        "@id": `${SITE_URL}/#platform`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}
