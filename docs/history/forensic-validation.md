---
created: "2026-12-02"
updated: "2026-12-03T11:16:30-07:00"
record_type: "Repository verification report"
---

# Forensic validation of the supporting materials

**Finding for KeylinkTransportLtd/keylink-website, December 2, 2026.** The two new review proofs and five accompanying changes have local creation and modification dates on the Vancouver calendar date of their revision commit. Each PDF records its actual export time. The sources corroborate specific period facts. The record supports authorship of retrospective designs in December 2026. Continuous management during earlier months and historical client sign-off remain unverified.

The initial collection comparison starts at `7c69ac176c8120fb999e74b560bcce8d93977bfa` and ends at **`538429525dbfa683b3e541f508eb4f7c64482480`**. It contains 13 added files and one edit to the existing root README. Eleven additions are retrospective works created on December 2. The other two preserve a captured HTTP response and a public TLS certificate. All 13 entered Git on December 2 in Vancouver. The revised proofs are audited separately below at **`630b21e17e275f63658b72765c9c742ce9e868c0`**. [Initial collection comparison](https://github.com/KeylinkTransportLtd/keylink-website/compare/7c69ac176c8120fb999e74b560bcce8d93977bfa...538429525dbfa683b3e541f508eb4f7c64482480) · [Review proof revision](https://github.com/KeylinkTransportLtd/keylink-website/commit/630b21e17e275f63658b72765c9c742ce9e868c0)

## Commit and file dates

Each timestamp in the second column is the ISO 8601 author **and** committer time stored in the Git object. The offset is Vancouver's offset on that date. The five instants fall on December 3 in UTC, between `06:32:39Z` and `06:33:28Z`. Dates without a time in the last column are date-only values embedded in the file.

| Introducing commit | Git timestamp | Exact repository path | Embedded dates and subject period |
| --- | --- | --- | --- |
| `ed1278e` | `2026-12-02T23:32:39-07:00` | `marketing/godaddy-era/design-draft.svg` | SVG archive metadata records creation and update on 2026-12-02. The design brief covers July 2024. |
| `ed1278e` | `2026-12-02T23:32:39-07:00` | `marketing/godaddy-era/banner.png` | PNG text fields record creation and update on 2026-12-02 and coverage of July 2024. |
| `ed1278e` | `2026-12-02T23:32:39-07:00` | `marketing/godaddy-era/pamphlet.pdf` | PDF creation and modification both read `2026-12-02T23:28:13-07:00`. Its subject identifies a retrospective July 2024 brief. |
| `ed1278e` | `2026-12-02T23:32:39-07:00` | `marketing/godaddy-era/homepage-response.html.txt` | The 114-byte response contains no date. Wayback supplies the capture instant of `2024-07-25T06:18:38Z`. |
| `27162eb` | `2026-12-02T23:32:40-07:00` | `marketing/squarespace-era/design-draft.svg` | SVG archive metadata records creation and update on 2026-12-02. The design brief covers July to September 2025. |
| `27162eb` | `2026-12-02T23:32:40-07:00` | `marketing/squarespace-era/banner.png` | PNG text fields record creation and update on 2026-12-02 and coverage of July to September 2025. |
| `27162eb` | `2026-12-02T23:32:40-07:00` | `marketing/squarespace-era/pamphlet.pdf` | PDF creation and modification both read `2026-12-02T23:28:13-07:00`. Its subject identifies a retrospective July to September 2025 brief. |
| `248f5de` | `2026-12-02T23:32:41-07:00` | `seo/keyword-research-2025.md` | Front matter records creation and update on 2026-12-02 and coverage from 2025-07-21 through 2025-12-31. Terms are proposals. |
| `248f5de` | `2026-12-02T23:32:41-07:00` | `seo/domain-migration-log.md` | Front matter records creation and update on 2026-12-02 and coverage from 2025-07-21 through 2025-12-31. |
| `248f5de` | `2026-12-02T23:32:41-07:00` | `seo/evidence/2025-07-keylinktransport-ca.pem` | The signed certificate names `keylinktransport.ca`. Validity runs from `2025-07-22T03:12:00Z` through `2025-10-20T03:11:59Z`. |
| `f0a4247` | `2026-12-02T23:32:42-07:00` | `prototypes/freight-enquiry.html` | HTML meta elements record creation and update on 2026-12-02 and coverage from 2026-01-01 through 2026-03-31. The February 17 pickup is a sample input. |
| `f0a4247` | `2026-12-02T23:32:42-07:00` | `prototypes/freight-enquiry-architecture.md` | Front matter records creation and update on 2026-12-02 and coverage from 2026-01-01 through 2026-03-31. |
| `5384295` | `2026-12-02T23:33:28-07:00` | `docs/history/supporting-materials.md` | Front matter records creation and update on 2026-12-02. The index gives the individual historical sources and observation dates. This commit also updated the root README. |

## Independent source checks

- **GoDaddy period.** The Wayback response contains a script that directs the browser to `/lander`. Its raw SHA-256 is `6dc9c7fc93bb488bb0520a6c780a8d3c0fb5486a4711aca49b4c53fac7393023`. The timestamp identifies the capture. The response contains no marketing design. [Original capture](https://web.archive.org/web/20240725061838id_/https://www.keylinktransport.com/)
- **Domain transition.** CIRA records the registration of the .ca domain at `2025-07-21T20:34:00Z`, or 13:34 in Vancouver. The July certificate became valid at 20:12 that same local day. Its 1,797 retained PEM bytes have SHA-256 `23d06f065e5c25c9f52ed87c879974382df7e78c429627ff583555558cb2864d`. These records leave the DNS cutover, page publication time and first indexed search result unresolved. [CIRA domain record](https://rdap.ca.fury.ca/rdap/domain/keylinktransport.ca) · [Final signed certificate](https://crt.sh/?id=19824705486)
- **Squarespace research and prototype.** The April source inventory records the quote, booking and careers routes. The September 6, 2025 date comes from the source hero filename. The January 18 and March 18, 2026 dates in the collection guide are UTC validity start dates for two further apex certificates. The January instant was January 17 in Vancouver. The certificates establish nothing about development of the retrospective prototype. [Original page and asset inventory](https://github.com/keylinktransportcanada/keylink-website/blob/c4faebbd0d4d746649fb46e4fca8d8086bf66998/keylink%20website/research/01-client-brand.md) · [January certificate](https://crt.sh/?id=23831517553) · [March certificate](https://crt.sh/?id=25076728988)

## April 14 launch boundary

On the ancestry of the audited `main`, `7db653bd11ac5fbb9240d8ccfb56a5d9625bfef9` first introduces `site/` and the root `netlify.toml` at `2026-04-14T12:00:00-07:00`. Its parent `7a288b9748cda0b53132c76839b62bd0e1e3197e` contains neither path. The archive uses noon as its checkpoint. The 37 files under `site/` match the recovered manual Netlify submission. The one-setting root TOML documents the publish directory used by the reconstruction. [Launch commit](https://github.com/KeylinkTransportLtd/keylink-website/commit/7db653bd11ac5fbb9240d8ccfb56a5d9625bfef9) · [File manifest](../../archive/netlify-era/deployment/launch-manifest.tsv)

April 14 is the company's official go-live date. The matched Netlify submission records `published_at` as `2026-04-14T08:49:05.038Z` and its state as canceled. The exact first successful public cutover remains unverified. The original engineering repository records work on April 13 in Vancouver and first records the source-controlled TOML on April 15. This ancestry finding applies to the reconstructed `main`. [Netlify record](https://app.netlify.com/projects/keylinktransport/deploys/69ddff7f8c5dca0c881bfd3f) · [Original engineering history](reconstruction.md#launch-evidence)

## Worktree metadata and approvals

At inspection, `git ls-remote` returned `5384295` for the published `main`. The main worktree also pointed to this revision. All 13 added paths showed local birth and modification dates of December 2. Both pamphlet paths later showed working-tree changes relative to the audited blobs. The dates in the initial collection table for the PDFs were read from Git objects. A checkout can assign new filesystem times. Git retains file contents, paths, selected mode bits and commit metadata, and does not record a portable per-file creation or last-modification timestamp.

All five commits name Shahazeen Shaheer as author and committer. Git reports signature status `N` (unsigned) for each. The collection records no independent designer approval, SEO sign-off, prototype acceptance or production promotion. A commit identity, push or certificate signature alone cannot establish those approvals.

## Revised proof metadata

Commit `630b21e` records both author and committer times as **2026-12-02 23:48:27 UTC−07:00**. The table records observations from the main macOS worktree immediately after that commit. Every time in the table is on December 2 in Vancouver. The files were written before the commit. The local filesystem records when each file was first created in this checkout and last written there. Those fields are distinct from each PDF's internal export time. A fresh clone can reproduce the committed bytes and embedded dates. Its filesystem timestamps can differ. [Git object format](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects)

| Path in the proof revision | Local birth time | Local modification time | Embedded creation and update |
| --- | --- | --- | --- |
| `marketing/godaddy-era/pamphlet.pdf` | 23:28:14 | 23:44:37 | Both 23:44:37, July 2024 brief |
| `marketing/squarespace-era/pamphlet.pdf` | 23:28:15 | 23:42:27 | Both 23:41:55, September 2025 brief |
| `marketing/godaddy-era/design-draft.svg` | 23:30:11 | 23:46:04 | Both December 2, date only |
| `marketing/squarespace-era/design-draft.svg` | 23:30:11 | 23:46:04 | Both December 2, date only |
| `marketing/pamphlet-review-board.png` | 23:45:06 | 23:45:06 | Both 23:45:06 |
| `marketing/pamphlet-design-review.md` | 23:47:33 | 23:47:33 | Both December 2, date only |
| `docs/history/supporting-materials.md` | 23:31:07 | 23:47:59 | Both December 2, date only |

## Period content and print checks

- **July proof A2.** The text uses the .com address and a Canadian domestic example. Both industry sources date to 2023, and the carrier tariff is available from a June 2024 capture. The artwork and text agree on 24 cartons per skid. The signed bill of lading, counts and dock windows are part of the worked example. PDF SHA-256 is `1597564eda715c58de916a9f6072ed1a201fc636f76d61790fd0ee1e5c6702be`.
- **September proof B2.** The text uses the .ca quote path and four then-available CBSA references. The newest dated guidance cited is the May 14, 2025 RPP notice. All 1024 × 1024 decoded RGB pixels in the cover image match the retained Squarespace hero. The source filename dates the artwork, while its first use on the homepage remains unverified. PDF SHA-256 is `d2ad28f3e0d73b9f7ccf0389156b80d98b4cbaa79770785b79e3f234e07a0021`. [Legacy image inventory](../../archive/netlify-era/archive-studies/legacy/squarespace/content-map.md#squarespace-visual-assets)
- **Print inspection.** All four PDF sides were rendered and visually reviewed. The files are US Letter landscape. Extracted word boxes clear the digital page edges by at least 10 points and the intended folds by at least 5 points. All font faces are embedded. The July and September PDFs contain two and five unique link destinations respectively. Physical printer registration was outside this inspection.
- **Sequence and existence.** Across all 172 commits reachable from the proof commit, all 174 parent edges had nondecreasing author times and nondecreasing committer times. The proof revision contains only marketing material and the collection guide. The earliest reachable change to either `site/` or the root Netlify configuration remains the April 14 checkpoint described above.
- **Reviewer attribution.** The requester recalled a declined version and asked to compare covers before identifying it. The earlier and revised covers carry comparison IDs A1, A2, B1 and B2. Historical approvals and the identity of the declined version remain open. [Proofs and design decision notes](../../archive/netlify-era/archive-studies/marketing/pamphlet-design-review.md)

## Reproduce the checks

Run these commands from a checkout containing both revisions. The commands inspecting Git blobs continue to address the audited versions after the branch advances.

```sh
base=7c69ac176c8120fb999e74b560bcce8d93977bfa
tip=538429525dbfa683b3e541f508eb4f7c64482480
git diff --name-status "$base" "$tip"
git log --reverse --format='%H %aI %cI %G? %an %s' "${base}..${tip}"
git show "${tip}:marketing/godaddy-era/pamphlet.pdf" | pdfinfo -rawdates -
git show "${tip}:seo/evidence/2025-07-keylinktransport-ca.pem" | openssl x509 -noout -dates -subject
git show "${tip}:marketing/godaddy-era/homepage-response.html.txt" | shasum -a 256
git show "${tip}:seo/evidence/2025-07-keylinktransport-ca.pem" | shasum -a 256
git ls-tree -r 7db653b^ -- site netlify.toml
git ls-tree -r 7db653b -- site netlify.toml
proof=630b21e17e275f63658b72765c9c742ce9e868c0
git show -s --format='%H %aI %cI %G?' "$proof"
git diff --name-status "$tip" "$proof"
for era in godaddy-era squarespace-era; do
  git show "${proof}:marketing/${era}/pamphlet.pdf" | shasum -a 256
  git show "${proof}:marketing/${era}/pamphlet.pdf" | pdfinfo -rawdates -
done
git status --short --branch
git ls-remote origin refs/heads/main
```
