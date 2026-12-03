# Website migration map

| Iteration | Period used for filing | Evidence and content |
| --- | --- | --- |
| [GoDaddy](godaddy-era/) | July 2024 through July 20, 2025 | The [captured .com homepage response](godaddy-era/assets/homepage-response.html.txt) and [36 editorial records](godaddy-era/blogs/) |
| [Squarespace](squarespace-era/) | July 21, 2025 through April 13, 2026 | The [.ca certificate](squarespace-era/domain/2025-07-keylinktransport-ca.pem), [six archived visuals](squarespace-era/assets/) and [13 editorial records](squarespace-era/blogs/) |
| [Netlify](netlify-era/) | April 14, 2026 onward | The [migration record](netlify-era/deployment/migration-to-netlify.md), [launch file manifest](netlify-era/deployment/launch-manifest.tsv), [27 editorial records](netlify-era/blogs/) and [subsequent archive studies](netlify-era/archive-studies/) |

## From the .com site to the .ca site

The GoDaddy homepage capture preserves a July 2024 response that directed visitors to `/lander`. Keylink dates the Squarespace transition to July 21, 2025. The domain registration and certificate independently anchor the .ca domain to that day in Vancouver. The first public page response on the new domain remains undated. The Squarespace collection preserves three Keylink-specific visuals and three shared template portraits. The later content inventory records the roles and CDN addresses of all six. [Domain research](netlify-era/archive-studies/seo/domain-migration-log.md) · [Content map and image sources](netlify-era/archive-studies/legacy/squarespace/content-map.md)

## From Squarespace to custom engineering

Keylink kept the .ca domain and replaced the Squarespace pages with its custom site. The official launch milestone is April 14, 2026. The first reachable production tree on this repository's current main branch contains 37 site files. The deployment configuration still publishes the root-level site directory. The engineering source collection includes prelaunch material, including an audit dated April 7. It retains its own provenance outside the three date buckets. The duplicate source snapshot under `keylink website/`, production tooling and design prompts likewise retain their original project paths. [Engineering research](../engineering/research/01-client-brand.md) · [Deployment configuration](../netlify.toml) · [Production tree](../site/index.html) · [Launch evidence](../docs/history/reconstruction.md#launch-evidence)

## Publication dates and article contents

All 76 Markdown editorial records were filed by the corresponding HTML page's JSON-LD `BlogPosting.datePublished`. Each date also matches the original Markdown publication label. Four July 2024 records fall under GoDaddy. The July 9, 2025 record falls under GoDaddy and July 22 falls under Squarespace. The full articles and their images continue to serve from their existing locations. The catalogue links each archive entry to the full article, its local HTML source and the unchanged pre-move Markdown at a pinned revision. A publication label establishes the filing date. Independent captures would be needed to establish that the original platform served a particular article on that date. [Complete article catalogue](README.md)

Earlier entries retain the publication label and category. They use a catalogue link in place of the current site's page link and image wrapper. Where a summary or title named a later year, the earlier entry omits that field and the catalogue preserves the entire original. This affects the October 8, 2024 carbon-tax projection, July 9, 2025 ELD record, November 26, 2025 cross-border outlook and February 11, 2026 workforce projection. The July ELD summary describes a subsequent year as already elapsed. Its source date and wording remain visible for review. The March 18, 2026 tariff title refers to its own publication year.

## Research, design and management records

The subject of a document and the date of its preparation are recorded separately. The GoDaddy audit and Squarespace transition notes are later archive studies. The December design sheets, pamphlets, SEO analyses and offline prototype also have documented later creation dates. They are together in the later archive collection. Their earlier source materials, including the .com response, .ca certificate and Squarespace images, are filed separately in the period they document. The actual file date of each undated Squarespace illustration remains unknown. Its inclusion is based on the identified Squarespace source. [Research studies](netlify-era/archive-studies/research/) · [Design studies](netlify-era/archive-studies/marketing/) · [Historical collection guide](../docs/history/supporting-materials.md)

Attributed recollections and verification reports keep their established paths under `docs/`. Each meeting entry distinguishes the period recalled from the date the participant account entered the archive. [Management minutes](../docs/management/meeting-minutes/pamphlets.md) · [Verification report](verification.md)

## Exact relocation commands

The tab-separated manifest has one source path and one destination path per line, without a heading. These were the relocation commands run from the repository root after preparing the manifest. They describe a one-time migration from revision `e03b62b3e5faedc72c1ae7ca7209de9ab9faea02`. The complete change also updates navigation, catalogue entries and verification documents. [All 108 path mappings](moves.tsv)

```sh
mkdir -p archive
while IFS="$(printf '\t')" read -r src dst; do
  mkdir -p "$(dirname "$dst")"
  git mv -- "$src" "$dst"
done < archive/moves.tsv
```
