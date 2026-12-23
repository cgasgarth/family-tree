# Gasgarth family tree

A single-page family tree for the Gasgarth, Overman, Austin, Datz, Babul, Houston and Rich families, built from original records.

**Live: https://cgasgarth.github.io/family-tree/**

## Looking at it

Open `site/index.html` in a browser, or use the link above. There is no build step and no server needed. Every push to `main` republishes the site.

## Layout

| Path | What it holds |
| --- | --- |
| `site/index.html`, `site/styles.css` | Page structure and layout |
| `site/app.js` | Chart, person panel, search and navigation |
| `site/family.js` | Family relationships shared by the chart and the exports |
| `site/people.js` | Every person. The only place to edit family facts |
| `site/records/` | Pictures shown on the page, cropped for the web |
| `evidence/` | Full original scans, kept out of the page |
| `notes/` | Research notes, one file per round and branch |
| `tickets/` | One open question per person, with its state |
| `data/` | `tree.json` and `ancestors.csv`, rebuilt from `people.js` |
| `tools/sync-data.mjs` | Checks the records and rewrites `data/` and `records.json` |

## Editing the tree

Edit `site/people.js`. The numbered entries in `PEOPLE` start with Connor at 1. For each number n, the father is 2n and the mother is 2n + 1. An ancestor can appear on two branches.

Use a unique lowercase key in `RELATIVES` for a sibling, an additional spouse or an ancestor of that spouse. Give a sibling a `parents` list such as `[2, 3]`. Give a spouse a single `partner` number and a role such as `"Second husband"`. The chart links both people automatically. Marriage alone never creates a parent link.

When a spouse’s parents are known, add their keys to the spouse as a `parents` list. Give each of those ancestors the role `"Father"` or `"Mother"` and set `branch` to the spouse’s key. Earlier generations use the same `branch` value and are listed in the `parents` of their own child. The page writes roles such as “Father of Kathleen Eleanor Cronin” and adds a “Show ancestors” button under the spouse’s card.

Run `node --test tools/family.test.mjs` and `node tools/sync-data.mjs` with Node 22 or newer. The JSON export keeps relatives in a separate list with links to the numbered records and counts the ancestors of spouses on their own. The CSV covers Connor and the direct line.

## How facts are marked

Select a person to see the evidence and confidence level where available. A pale card and a dashed line mark low confidence. A striped card marks an open question. Gray cards show additional spouses and their families. The “Open questions” list collects possible links for further research.
