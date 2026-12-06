# Agent notes

This repository generates the GitHub profile README and the SVG badges.

`README.md` and `README.id.md` are build output. The scheduled `profile-tiles`
workflow reruns the generator and commits the result, so a hand edit disappears
on the next run. `node scripts/test-profile.mjs` also fails when the committed
files do not match the generator.

To change wording:

1. Edit the `en` or `id` block in `scripts/profile-content.mjs`. Shared fields
   (name, social links, tech badges) sit outside the locale blocks.
2. Run `node scripts/build-profile.mjs`.
3. Run `node scripts/test-profile.mjs`.

The test checks headings, links, alt text, images, and that both READMEs match
the generator. If it fails, fix the content file and rebuild; do not patch the
generated README.

The language and streak cards are served by the portfolio, not by this repo.
Read `docs/readme-cards.md` before changing `stats.languages` or `stats.streak`.
