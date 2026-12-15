# EndoFem

[Website](https://endofem.vercel.app/) · [View the 10-slide PDF](public/pitch/EndoFem.pdf) · [Download editable PowerPoint](https://github.com/wysh3/endofem-website/raw/refs/heads/main/public/pitch/EndoFem.pptx)

[![EndoFem pitch deck cover showing a removable menstrual collection strip on a pad](public/pitch/cover.png)](public/pitch/EndoFem.pdf)

## The clinical question

When pelvic pain persists after a normal ultrasound, could a menstrual fluid test help a gynaecologist decide who needs earlier specialist review?

EndoFem is a research project in India exploring that question. The proposed design pairs a removable strip worn on a patient's usual pad with a laboratory report showing five individual biomarker measurements. The team has developed a 3D design and a validation plan. Laboratory feasibility and clinical benefit remain unproven.

**Rai Biswas** leads product research and originated the concept. **Vishruth M R** leads technology and business development. The team is [seeking clinical and laboratory collaborators](https://endofem.vercel.app/join).

## Website

| Page | Source |
| --- | --- |
| [Home](https://endofem.vercel.app/) | [Home page component](src/components/home-page.tsx) |
| [Collection and analysis](https://endofem.vercel.app/how-it-works) | [How it works](src/app/how-it-works/page.tsx) |
| [Clinical science](https://endofem.vercel.app/ways-to-meet) | [Biomarker rationale](src/app/ways-to-meet/page.tsx) |
| [Validation](https://endofem.vercel.app/trust) | [Study plan](src/app/trust/page.tsx) |
| [Partner enquiries](https://endofem.vercel.app/join) | [Join page](src/app/join/page.tsx) |

## Local development

The site uses Next.js App Router, React, TypeScript and CSS. It deploys on Vercel. With Node.js 22 and npm installed, run the following commands and open [localhost:3000](http://localhost:3000).

```sh
npm ci
npm run dev
```

For local signup testing, connect a private Vercel Blob store and set `BLOB_READ_WRITE_TOKEN` in `.env.local`. Static pages and deck downloads work without it.

Run the following checks before publishing changes.

```sh
npm run lint
npm run typecheck
npm run build
```

## Updating the deck

Keep the [PDF](public/pitch/EndoFem.pdf) and [PowerPoint](public/pitch/EndoFem.pptx) in sync. To refresh the linked cover image, run this command from the repository root with Poppler installed.

```sh
pdftoppm -singlefile -f 1 -l 1 -scale-to 1440 -png public/pitch/EndoFem.pdf public/pitch/cover
```

See the [design guide](design/DESIGN_DIRECTION.md) for typography, colours and editorial guidance.
