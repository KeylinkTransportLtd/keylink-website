# Website archive verification

## Publication dates and internal contents

All 76 editorial records were compared with the JSON-LD publication date in the corresponding full HTML article, the original Markdown publication label and the source filename. All three agreed. The inclusive boundaries are July 21, 2025 for Squarespace and April 14, 2026 for Netlify. The resulting counts are 36, 13 and 27. Each catalogue row resolves to its local era file, local full article and pinned original Markdown. [Article catalogue](README.md)

The early folders contain 49 editorial records, two finding aids and eight source files. The text was checked for later calendar dates, Netlify mentions and custom-site paths. The three Squarespace portraits retain March 8, 2021 XMP dates. The .ca certificate's validity runs from July 22 through October 20, 2025 in UTC. The exact bytes of the six images, certificate and GoDaddy response match the pre-move Git objects. The four editorial exceptions are documented individually in the map. The placement of an item does not authenticate the first public hosting platform. [Publication exceptions](migration-map.md#publication-dates-and-article-contents)

The Git dates of this reorganization record the actual archival work. All included editorial publication dates and identified document creation, update and approval dates precede or coincide with the archival commit. Some original articles discuss future events or projections. For example, the November 19 budget article discusses 2027. Such dates are part of the source text. A literal assertion that every calendar reference in every historical file predates its introducing commit would be incorrect. This check concerns document and publication timestamps. Filesystem checkout times are outside its scope.

## Sequential integrity and code existence

The check compares both author and committer instants against every immediate parent on every branch reachable from the archive commit. It also examines the actual file tree for each prelaunch revision. The archive commit has 176 reachable revisions and 178 parent edges, with zero author-time or committer-time inversions. Seven revisions precede April 14 in Vancouver. None contains the root `site/` tree or `netlify.toml`. The first revision containing either path is `7db653bd11ac5fbb9240d8ccfb56a5d9625bfef9`, April 14 at noon Vancouver time. Its parent contains neither path. The archive reorganization preserves the 395-file production tree (`07be441d58f3845df0949e486889adefe84fb55d`) and the Netlify config blob (`15de88550d926a6082b2879c17813b56468d4864`). [Launch commit](https://github.com/KeylinkTransportLtd/keylink-website/commit/7db653bd11ac5fbb9240d8ccfb56a5d9625bfef9)

**Finding.** The prelaunch code-existence conflict is resolved on the audited ancestry of this repository’s main branch. Other branches and the original engineering repository have independent histories. The predecessor contains April 13 source work in Vancouver. The archived noon checkpoint represents the company's official launch date. Its matched Netlify submission was canceled, and the exact first successful public cutover remains unverified. [Deployment evidence](../docs/history/reconstruction.md#launch-evidence)

## Reproduce the checks

From the repository root, the following commands show the parent and launch trees, compare production against the pre-move baseline, and verify all 108 move destinations. The migration map lists the Git move commands.

```sh
base=e03b62b3e5faedc72c1ae7ca7209de9ab9faea02
launch=7db653bd11ac5fbb9240d8ccfb56a5d9625bfef9
git ls-tree -r "$launch^" -- site netlify.toml
git ls-tree -r "$launch" -- site netlify.toml
git diff --exit-code "$base" HEAD -- site netlify.toml
while IFS="$(printf '\t')" read -r src dst; do
  git cat-file -e "$base:$src" && git cat-file -e "HEAD:$dst" || exit 1
done < archive/moves.tsv
```
