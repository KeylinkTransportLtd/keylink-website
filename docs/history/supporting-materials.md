---
created: "2026-12-02"
updated: "2026-12-03T11:16:30-07:00"
record_type: "Collection guide"
---

# Marketing, search and prototype collection

Each design study has a historical brief and its own creation date. The artwork, search analysis and browser demo were prepared on December 2, 2026. Two files preserve original source bytes: the GoDaddy homepage response and the public certificate for the .ca domain. The dated records below establish what can be traced to each period.

## Open the materials

| Brief | Editable design draft | Web banner | Printable pamphlet |
| --- | --- | --- | --- |
| July 2024 GoDaddy freight enquiry | [Waybill layout](../../archive/netlify-era/archive-studies/marketing/godaddy-era/design-draft.svg) | [1500 × 500 PNG](../../archive/netlify-era/archive-studies/marketing/godaddy-era/banner.png) | [From pallet to pickup](../../archive/netlify-era/archive-studies/marketing/godaddy-era/pamphlet.pdf) |
| July to September 2025 Squarespace quote request | [Container layout](../../archive/netlify-era/archive-studies/marketing/squarespace-era/design-draft.svg) | [1500 × 500 PNG](../../archive/netlify-era/archive-studies/marketing/squarespace-era/banner.png) | [The northbound truckload](../../archive/netlify-era/archive-studies/marketing/squarespace-era/pamphlet.pdf) |

Print both PDFs on US Letter landscape at actual size, double-sided, with a short-edge flip. For the July roll-fold, place the open inside spread face up, fold the narrow right panel inward, then fold the left panel over it. For September, place the inside spread face up and fold the left half over the right. The navy container cover should face up.

The four cover previews identify the earlier layouts and the two review proofs. The notes document the editorial choices, print checks, period sources and status of the requested client review. [Compare covers](../../archive/netlify-era/archive-studies/marketing/pamphlet-review-board.png) · [Pamphlet design and decision notes](../../archive/netlify-era/archive-studies/marketing/pamphlet-design-review.md) · [Forensic validation report](forensic-validation.md)

- **Search.** The keyword study maps five search intents to the original Squarespace routes. The migration log records domain registration, certificate validity, subsequent evidence gaps and the proof needed to verify an individual redirect. [Keyword research](../../archive/netlify-era/archive-studies/seo/keyword-research-2025.md) · [Migration log](../../archive/netlify-era/archive-studies/seo/domain-migration-log.md)
- **Prototype.** Open the HTML file in a browser and choose **Load sample request**, then **Prepare review copy**. The fictional quote workflow runs locally. The architecture notes explain validation, data flow and how the domestic and cross-border paths differ. [Offline HTML](../../archive/netlify-era/archive-studies/prototypes/freight-enquiry.html) · [Architecture notes](../../archive/netlify-era/archive-studies/prototypes/freight-enquiry-architecture.md)

## Dated evidence

| Date | Surviving record | What it establishes |
| --- | --- | --- |
| July 25, 2024 | [Original 114-byte homepage response](../../archive/godaddy-era/assets/homepage-response.html.txt) · [Wayback capture](https://web.archive.org/web/20240725061838id_/https://www.keylinktransport.com/) | A browser opening the captured .com homepage was directed to `/lander`. The response contains no banner or pamphlet. |
| August 5 to 15, 2024 | [Carrier homepage captures referenced in the peer study](../../archive/netlify-era/archive-studies/research/02-competitor-analysis.md) | The captures preserve the service, quote and jobs navigation of three peer carriers during the audit period. |
| July 21, 2025 | [Canadian registration record](https://rdap.ca.fury.ca/rdap/domain/keylinktransport.ca) · [Signed public certificate](../../archive/squarespace-era/domain/2025-07-keylinktransport-ca.pem) | The .ca registration and the certificate's validity start both fall on July 21 in Vancouver. They do not supply a page publication time. |
| September 6, 2025 | [Homepage hero in the asset inventory](../../archive/netlify-era/archive-studies/legacy/squarespace/content-map.md#squarespace-visual-assets) | The date sits in the source filename of the container graphic. There is a flat graphic behind the headline, not a photograph, so the 1.1 MB PNG in the build is oversized for what it is. Its first use on a Keylink page is still unknown. |
| November 3, 2025 | [Archived portrait](https://web.archive.org/web/20251103233659id_/https://images.squarespace-cdn.com/content/v1/5ec321c2af33de48734cc929/5f51d141-ec8e-4161-ab75-f36a938ab9b4/Rectangle+16.jpg) · [Retained image](../../archive/squarespace-era/assets/template-team-02.jpg) | The image bytes were available on the shared Squarespace CDN by this date. |
| January 18 and March 18, 2026 (UTC) | [January certificate](https://crt.sh/?id=23831517553) · [March certificate](https://crt.sh/?id=25076728988) | Two further signed certificates name the apex domain. Neither records prototype development or a particular website response. |
| April 7, 2026 | [Original engineering quality audit](../../engineering/research/04-quality-audit.md) | A surviving engineering document dates its own review to one week before the company's official launch. |

The homepage response's SHA-256 is `6dc9c7fc93bb488bb0520a6c780a8d3c0fb5486a4711aca49b4c53fac7393023`. The retained public certificate's PEM SHA-256 is `23d06f065e5c25c9f52ed87c879974382df7e78c429627ff583555558cb2864d`. Original bytes retain their native metadata. The date on a certificate, the date on a source image name, and the writing date of a design study describe different events.
