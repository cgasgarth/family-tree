# Gasgarth family tree

A single-page family tree for the Gasgarth, Overman, Austin, Datz, Babul, Houston and Rich families, built from original records.

**Live: https://cgasgarth.github.io/family-tree/**

## Looking at it

Open `site/index.html` in a browser, or use the link above. There is no build step and no server needed. Every push to `main` republishes the site.

## Layout

| Path | What it holds |
| --- | --- |
| `site/index.html` | The page: chart, person panel, search, lists |
| `site/people.js` | Every person. The only place to edit family facts |
| `site/records/` | Pictures shown on the page, cropped for the web |
| `evidence/` | Full original scans, kept out of the page |
| `notes/` | Research notes, one file per round and branch |
| `tickets/` | One open question per person, with its state |
| `data/` | `tree.json` and `ancestors.csv`, rebuilt from `people.js` |
| `tools/sync-data.mjs` | Checks `people.js` and rewrites the files in `data/` |

After editing `site/people.js`, run `node tools/sync-data.mjs`.

## How facts are marked

Each person carries a confidence: high, medium or low. Low draws a pale card with a dashed line, and an open question draws a striped card. Possible links that are not proven are listed separately under "Possible connections", never mixed into the proven chart.
