# Hans present

A Dutch Christmas present unwrapping page. Plain HTML, CSS, and JavaScript;
no build, runtime dependencies, accounts, analytics, or stored answers.

## Run locally

Requires Python 3 to serve the files and Node.js 20+ for the tests.

```sh
npm start
npm test
```

Open http://localhost:4173. The ten-step flow starts again on refresh or
with “Nog eens uitpakken” after the reveal. The black screen lasts 3.6 seconds;
it does not switch off the phone. Match details follow the gift giver's brief.

## Publish

GitHub Pages serves the root files directly from `main` / `(root)` with
“Deploy from a branch” as its source. Merging to `main` publishes the page;
the workflow only runs validation tests. `.nojekyll` skips Jekyll processing.
The URL, title, and link preview deliberately do not mention the match.
The page asks search engines not to index it; the source itself is public.

## Phone checks

Try the whole flow at 320px and 390px widths, with the keyboard open on name
and postcode fields. Check wrong and empty inputs, all three knots, the terms
checkbox, blackout, reveal, and replay. Reduced-motion settings disable the
short screen transitions. Long screens scroll rather than clipping buttons.
