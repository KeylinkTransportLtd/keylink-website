# Commit and deploy rules

Netlify publishes site/ to the live domain on every push to main. Everything below keeps that predictable.

## Messages

Subject only, imperative, under 72 characters, starting with the area: Home, Hero, Services, Blog, Docs, Archive, Build.

Say what changed in the subject. Give the reason in the body only when it is not obvious.

If the commit touches nothing under site/, end the subject with [skip netlify].

No trailers. No Co-Authored-By, no "Generated with" line.

Examples:

    Hero: move the shipping label clear of the box edge
    Docs: record the pre-launch check [skip netlify]
    Blog: add the winter routing post

## Assets

/css, /js and /assets are cached for a year. A changed file there needs a new file name or a bumped ?v= number. Never reuse a name with different bytes.

## Dates

Do not edit a date written inside a file unless the owner supplies the new date. That covers blog Published lines, datePublished, the privacy and terms Last updated lines, and report headers.

## Signing

Signing is automatic. user.signingkey and commit.gpgsign are set in this clone, so a plain git commit is signed with the studio key, which is listed in allowed_signers. Do not pass -S and do not turn signing off.

## Pushing

Push main directly. A pre-push hook blocks an unsigned commit, a commit outside site/ with no [skip netlify] tag, and a changed css or js file with no ?v= bump. If it blocks, fix the commit rather than using --no-verify.

## Files to leave alone

allowed_signers and netlify.toml are the trust root and the deploy rule. Do not edit either without being asked.

## Stale files

Read a file from origin before editing it, git show origin/main:path, in case the working copy is older than the branch.

## Before you push

Run git diff --stat against the previous commit and say which files are in it. If site/ is not in it, confirm [skip netlify] is in the subject.
