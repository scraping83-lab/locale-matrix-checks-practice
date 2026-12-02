# meridian-locale-checks

The Meridian Coaching landing page ships in English and German, for three viewport classes. `locales/*.json` hold the strings, `scripts/check.mjs` validates one locale for one viewport, and the Checks workflow runs every locale × viewport pair as a matrix job with a summary table.
