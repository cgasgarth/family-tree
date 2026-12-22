# How the site is built

- `site/people.js` holds every person: one record each, keyed by ancestor number. It is the only place to edit people.
- `site/index.html` is the page: chart, person panel, search and lists. It has no family data in it.
- After an edit, run `node tools/sync-data.mjs`. It checks the records and rewrites `data/tree.json`, `data/ancestors.csv` and `records.json`. Do not edit those by hand.
- Pictures are in `site/records/`. In `photos`, a third value of `strip` (wide census rows) or `doc` (other documents) puts the picture under Records. No third value means a portrait or gravestone, shown at the top.
- `conf`: `high`, `medium` or `low`. `low` draws a pale card and a dashed line. `open: true` draws a striped card.
- `story` is a list of paragraphs. `events` is a list of `[year, text]` in date order. `leads` holds possible links that are not proven.
- Search looks through names, places, stories and events.
- Color comes from the great-grandparent (persons 8 to 15) whose line the person is on.
