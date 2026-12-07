# Source Cooperative: Data Publishing at Scale

Slides for the AGU Annual Meeting 2026 talk IN21A-07 (Tuesday, 8 December 2026) by Tyler Erickson, Radiant Earth. Built with [Slidev](https://sli.dev). Many slides are adapted from Anthony Lukach's [CNG 2026 talk](https://github.com/alukach/slides-2026-cng-building-source-cooperative).

The deck comes in two versions:

- **Live**, for the booth: live iframes of source.coop and related sites. Published at <https://tylere.github.io/AGU26-Source-Cooperative/>.
- **Export**, for the session room, which has no internet: a PDF and PPTX built from screenshots, with static images in place of the live iframes.

A slide whose frontmatter has `only: live` or `only: export` appears in just that version; every other slide appears in both. `SLIDEV_TARGET` picks the version (see `setup/preparser.ts`).

## Run

```sh
pnpm install
pnpm dev            # both versions, http://localhost:3030; badges mark live-only and export-only slides
pnpm dev:live       # live version only, port 3032
pnpm dev:export     # export version only, port 3031
pnpm export:static  # dist/agu26/slides.pdf, slides.pptx and png/ (one frame per slide and click)
```

`pnpm export:static` starts its own export-version server on port 3031, so `pnpm dev` can keep running. Live iframes are captured as they look at export time.

## Publish the live version

```sh
node_modules/.bin/slidev build slides.md --base /AGU26-Source-Cooperative/ --out <dir>
```

Then add an empty `.nojekyll` to `<dir>` and force-push it as the `gh-pages` branch. GitHub Pages serves that branch.

## Assets

Still images for the export version are in `public/stills/`. The xkcd comic on the problem slide is [xkcd #949](https://xkcd.com/949/) by Randall Munroe, CC BY-NC 2.5.

The Source brand (fonts, colours, logo) comes from `slidev-addon-source`, linked from the private `radiantearth/re-branding` repo, which must be cloned at `../../radiantearth/re-branding` relative to this folder. Berkeley Mono loads from the Radiant Earth CDN, so built output contains no licensed font files.
