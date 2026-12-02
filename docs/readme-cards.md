# README cards: handoff

The portfolio repo serves three SVG cards and this repo embeds them, leaving
the drawing to the portfolio. The URLs are already wired into
`scripts/profile-content.mjs` and asserted in `scripts/test-profile.mjs`.

- `https://f-wafa.vercel.app/readme/stats.svg` (light)
- `https://f-wafa.vercel.app/readme/stats.svg?theme=dark`
- `https://f-wafa.vercel.app/readme/languages.svg` (light)
- `https://f-wafa.vercel.app/readme/languages.svg?theme=dark`
- `https://f-wafa.vercel.app/readme/streak.svg` (light)
- `https://f-wafa.vercel.app/readme/streak.svg?theme=dark`

All three are 800x300, server-rendered, with no JavaScript, hover, or click.
Each card plays one short entrance animation when the image loads. Add
`?motion=off` to any URL for the final frame without motion (useful for
screenshots and print). They print the data timestamp in UTC. The streak card
includes a flat flame mark. The language card includes the donut. The stats
card leads with contributions in the last year, then stars, forks, and the
supporting counts.

## Maintenance

`README.md` and `README.id.md` are generated. Do not edit them by hand.

All three cards already point at the portfolio. This is the current wiring in
`scripts/profile-content.mjs`:

```js
    card: {
      light: "https://f-wafa.vercel.app/readme/stats.svg",
      dark: "https://f-wafa.vercel.app/readme/stats.svg?theme=dark",
    },
    languages: {
      light: "https://f-wafa.vercel.app/readme/languages.svg",
      dark: "https://f-wafa.vercel.app/readme/languages.svg?theme=dark",
    },
    streak: {
      light: "https://f-wafa.vercel.app/readme/streak.svg",
      dark: "https://f-wafa.vercel.app/readme/streak.svg?theme=dark",
    },
```

If a portfolio route moves, update the matching pair here and the URL
assertions in `scripts/test-profile.mjs` (lines 151 to 156). Rebuild and test:

```sh
node scripts/build-profile.mjs
node scripts/test-profile.mjs
```

Commit the generated `README.md` and `README.id.md` with the source change.

## Layout rules

- The generator's `picture()` helper wraps each pair in `<picture>`. It does
  not add `width` or `height`; the SVG carries 800x300, so GitHub uses the
  intrinsic size. That is acceptable. If you add dimensions, update the exact
  `<img ... />` assertion in `test-profile.mjs` too.
- Keep the cards stacked. Three 800px cards in one row shrink the text on
  phones. If you put them in one row, expect the mono labels to become hard to
  read.
- Do not wrap a card in `<a>`. It is information, not a button.
- Keep the alt text. "GitHub Stats", "Top Languages", and "GitHub Streak" are
  still accurate.
- The image URLs must be absolute HTTPS. A relative path would resolve against
  `github.com`, not the portfolio.

## Freshness

- The portfolio caches GitHub data for an hour (`cacheLife("hours")`), then
  redraws all three cards from that cache.
- The route sends `Cache-Control: no-store, no-cache, max-age=0,
  must-revalidate`. GitHub's camo image proxy may still keep a copy.
- The language card prints `Updated ...` or `Cached ...` when the last fetch
  failed. The streak card prints `Updated ...`, or says the graph is
  unavailable when the streak is null. The stats card prints `Updated ...` or
  `Cached ...` the same way. If the timestamp is old, camo is serving an old
  copy.
- Last resort: add a version query to the profile URL, for example
  `.../streak.svg?v=20261201`, rebuild and commit. Extra query parameters are
  ignored by the route, and camo treats the new URL as a new image.
- `<picture>` follows the reader's operating system theme, not GitHub's manual
  theme toggle. There is no reliable way to follow the toggle in a README.

## Data semantics

- Languages: bytes from GitHub's `/languages` endpoint, summed over public,
  non-fork, non-archived repositories, excluding the `f-wafa` profile repo.
  The top five are shown, the rest are grouped as `Other (n)`. If any language
  call fails, the card switches to counting repositories by primary language
  and the label changes to `LANGUAGES BY REPOSITORY`.
- Streak: parsed from the public contributions HTML. The card shows the current
  streak, longest streak, active days in the last 30, and a 14-week heatmap. If
  the graph is unavailable, it says so instead of estimating.
- Stats: contributions in the last year come from the public contribution
  graph. If that total is unavailable, the card falls back to public
  repositories as the main figure and changes its label instead of guessing.
  Stars and forks are summed over the same public, non-fork, non-archived
  repositories as the language card. Commit, PR, and issue totals need GraphQL
  and a token, so they are not shown.
- The cards are informational, not interactive. The portfolio site keeps the
  interactive versions.

## Deploy order

The first rollout is done: the portfolio serves all three routes and this repo
already embeds them. Any later URL change follows the same order.

1. Deploy the portfolio change first.
2. Verify all six URLs return 200 with `image/svg+xml`.
3. Change this repo, rebuild, run the tests, commit.

If the profile is updated first, the README shows broken images until the
portfolio deploy lands.

## Verification

```powershell
$urls = @(
  "https://f-wafa.vercel.app/readme/stats.svg",
  "https://f-wafa.vercel.app/readme/stats.svg?theme=dark",
  "https://f-wafa.vercel.app/readme/languages.svg",
  "https://f-wafa.vercel.app/readme/languages.svg?theme=dark",
  "https://f-wafa.vercel.app/readme/streak.svg",
  "https://f-wafa.vercel.app/readme/streak.svg?theme=dark"
)
foreach ($url in $urls) {
  $r = Invoke-WebRequest -Uri $url -UseBasicParsing
  [pscustomobject]@{
    Url = $url
    Status = $r.StatusCode
    Type = $r.Headers["Content-Type"]
    Cache = $r.Headers["Cache-Control"]
    Bytes = $r.RawContentLength
  }
}
```

```powershell
$x = [xml](Invoke-WebRequest "https://f-wafa.vercel.app/readme/streak.svg" -UseBasicParsing).Content
"$($x.svg.GetAttribute('width'))x$($x.svg.GetAttribute('height'))"
```

Expected: 800x300, `image/svg+xml; charset=utf-8`, no `<script` and no
`href=` in the SVG. The default cards contain one `<style>` block for the
entrance animation; `?motion=off` contains none.

## Troubleshooting

- 404: the portfolio deploy does not include the route. Run `npm run build`
  there and check the route list.
- Broken image only on GitHub: open the origin URL in a private window. If it
  works there, camo could not fetch it; check the profile URL for a typo and
  retry after a minute.
- Old numbers: check the timestamp. Purge or version the camo URL. Do not lower
  the cache to minutes; the streak changes daily and the API has a rate limit.
- Wrong theme: the reader's OS is light while GitHub is dark, or the reverse.
  This is a `<picture>` limitation, not a bug in the card.
- Text looks different: the cards use system fonts because an SVG in an `<img>`
  cannot load a webfont. The layout and palette still match the portfolio.
- No animation: the card may have finished before it scrolled into view, or the
  browser blocks motion in images. Reload the page to replay it. For a still
  card, append `?motion=off` to the URL.

## Ownership

- Visual changes: `portfolio/src/lib/readme-svg.ts`,
  `portfolio/src/lib/flame.ts`, `portfolio/src/lib/language-slices.ts`.
- Route and cache headers: `portfolio/src/app/readme/*/route.ts`.
- This repo only changes the six URLs and the assertions around them.
