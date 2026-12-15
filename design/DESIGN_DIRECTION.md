# EndoFem design guide

[Website](https://endofem.vercel.app/) · [Pitch deck](../public/pitch/EndoFem.pdf)

The site introduces the proposed strip to clinicians, research partners and people exploring the project. Show the product early. Explain what a patient would collect, what the lab would measure and which decision the clinician would make.

## Website

Use Inter for navigation, body copy and forms. Use Instrument Serif for display text. The font definitions live in [layout.tsx](../src/app/layout.tsx) and the colour tokens live in [globals.css](../src/app/globals.css).

| Role | Colour |
| --- | --- |
| Rose accent | `#A22E4D` |
| Burgundy | `#7E1F3A` |
| Deep background | `#1E050D` |
| Ink | `#151214` |
| Warm white | `#FDF8F9` |

Use the [rose glass mark](../public/assets/endofem-hero.webp) on the home page. Keep text and controls legible without motion. Check narrow screens, keyboard focus and reduced motion before publishing.

## Presentation

Use the [editable deck](../public/pitch/EndoFem.pptx) as the template. Keep the Arial text editable, with left-aligned headings, restrained rose highlights and product imagery. Use the first PDF page for the README preview.

## Evidence and language

Separate published findings from EndoFem results. Identify proposed studies, cost assumptions and design targets explicitly. Describe the strip as a concept until there is working hardware. Keep clinical decisions with the physician.
