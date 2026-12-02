# Agent notes

This repository generates the GitHub profile README and the SVG badges.

- Do not edit `README.md` or `README.id.md` by hand. Edit
  `scripts/profile-content.mjs`, then run `node scripts/build-profile.mjs`.
- Run `node scripts/test-profile.mjs` after building.
- The language and streak cards are served by the portfolio, not by this repo.
  Read `docs/readme-cards.md` before changing `stats.languages` or
  `stats.streak`.
