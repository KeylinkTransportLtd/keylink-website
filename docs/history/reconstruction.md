# Website history reconstruction

Keylink reconstructed `main` on December 2, 2026. Dates in the GoDaddy and Squarespace phases describe the periods covered by retrospective records. Keylink chose noon Vancouver time on April 14, 2026 for the custom launch checkpoint. Git history, original source authorship, and Netlify publication are three separate records.

## Before and after

| Item | Former main history | Reconstructed main history |
| --- | --- | --- |
| First ancestor | January 9, 2024 in Vancouver. `c549620` contained research and custom website files. | August 30, 2024. `7cf999d` contains the GoDaddy audit and strategy. |
| Five research files at the original paths | All five first appeared in the old January root. The brand extraction examined Squarespace. The quality audit was dated April 7, 2026. | August 31, 2024 archival checkpoint. Seven files in `research/` cover the GoDaddy period. The original five engineering documents are preserved byte for byte in `engineering/research/`. |
| .ca migration | The old first-parent history lacked a domain registration checkpoint. | July 21, 2025 at 13:34 Vancouver time, the registry event for `keylinktransport.ca`. This dates the start of the transition. DNS cutover time remains unknown. |
| Squarespace visuals and content | The audited images were outside old main’s phased inventory. | November 15, 2025 image catalog. March 31, 2026 completed content map, six images, domain notes and performance record. |
| First `site/` code and routing | January 9, 2024 for `site/`. January 10, 2024 for `site/_redirects`. | April 14, 2026 at noon Vancouver time. All 37 files, including the redirect rules and search-engine files, match the Netlify submission identified below. |
| First `netlify.toml` | January 12, 2024 at `1e7685b`. | April 14, 2026 for the reconstructed publish-directory declaration. April 15 for the recovered original TOML with its build and cache rules. |
| Current production files | `site/` tree `07be441d58f3845df0949e486889adefe84fb55d`. | Identical tree, including all 395 paths and their Git modes. Current `netlify.toml` and `site/_redirects` also have the same blob IDs. |

The August records cite Keylink’s July homepage capture and carrier homepage captures from August. The .ca registry recorded registration at 20:34 UTC on July 21. The later engineering originals include the brand extraction, competitor analysis, build brief, quality audit and niche report. [GoDaddy audit](../../archive/netlify-era/archive-studies/research/audit-2024.md) · [Peer comparison](../../archive/netlify-era/archive-studies/research/02-competitor-analysis.md) · [Domain transition](../../archive/netlify-era/archive-studies/legacy/squarespace/domain-transition-notes.md) · [Preserved engineering research](../../engineering/research/01-client-brand.md)

## Launch evidence

The original engineering repository records source work on **April 13 Vancouver time**. The origin copy of that repository is kept at ShazzLazz/keylink-website and runs from 25 March to 11 October 2026; the first raw copy at keylinktransportcanada/keylink-website holds the revisions linked below. Its first two revisions match earlier Netlify submissions of 27 and 31 files. Keylink’s official public launch date is April 14. The restored launch checkpoint uses the 37-file manual production submission `69ddff7f8c5dca0c881bfd3f`, the last recorded attempt before noon that day. Netlify records `published_at` as 08:49:05.038 UTC (01:49 Vancouver) and the state as canceled. The first successful public cutover time remains unverified. Each recovered file matches both the size and raw SHA-1 in the Netlify file manifest. [Original source revision](https://github.com/keylinktransportcanada/keylink-website/commit/c4faebbd0d4d746649fb46e4fca8d8086bf66998) · [Netlify deploy detail](https://app.netlify.com/projects/keylinktransport/deploys/69ddff7f8c5dca0c881bfd3f) · [Launch file checksums](../../archive/netlify-era/deployment/launch-manifest.tsv)

Netlify manual submissions contain the published directory. The one-setting launch TOML expresses how the recovered files fit in this repository. The first source-controlled TOML appears in the original engineering repository at 11:39:47 Vancouver time on April 15. The later source versions, including updates to redirects and cache headers, follow their recorded history. [First original TOML commit](https://github.com/keylinktransportcanada/keylink-website/commit/2062674c66a0434c6456ef7ef9311487ce8ff5c7)

## Reconstruction and recovery

The former main tip was `1820b4ee626c162a80834c138714a14559b01fd7`. The audited archive tip `d700772087d67158e95f80702c24cb74ae55d5d8` is an ancestor of the reconstructed main. The intermediate phase merges retain the asset records and integrate the August research and July registry milestone. [Verified archive merge](https://github.com/KeylinkTransportLtd/keylink-website/commit/48e1b3619d1092e19c6942e3464d84c89a551ae4)

The [commit map](commit-map.tsv) covers all 239 formerly reachable commits. The first two source trees are identified as antecedents to the independently recovered launch submission. The subsequent 237 revisions map to 155 engineering snapshots. Changes sharing one evidenced timestamp are represented together. For example, 74 editorial Markdown files first appeared together on the October 14 push. Their article publication dates remain intact. Sources include original Git commits, GitHub push activity, Netlify records and local reflogs. One original source change included an additional local tool configuration file. For that change, the reconstruction preserves the tree from the former `main`. [October article import](https://github.com/KeylinkTransportLtd/keylink-website/compare/86c7a77789c4eea30207597f8b8f55073d830942...d3a406093e6545b5e17bd85c910c825b5bd68d85)

A complete, independently restored bundle of the former history is held locally under `keylink-main-before-timeline.bundle`. Its SHA-256 is `993b46d5ef9d7263cc23d7fa2d6800d557d6bcf2c82f16c64c37c8821643e5a8`. The local recovery branch is `backup/main-before-timeline-20261202`. Other repositories, retained Git objects, old clones, and Netlify records have their own histories.

## Verification commands

```bash
git log --reverse --first-parent --format='%h %aI %cI %s' main
git log --full-history --diff-filter=A --format='%h %cI %s' main -- netlify.toml site/_redirects
git merge-base --is-ancestor d700772087d67158e95f80702c24cb74ae55d5d8 main
git rev-parse main:site main:netlify.toml main:site/_redirects
```
