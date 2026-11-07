# Jon’s Log

[Jon’s Log](https://jonlo.xyz) is a personal journal of essays, notes, and crumbs. Astro builds the journal, format and tag archives, About and Now pages, RSS feed, and sitemap as a static site.

Keystatic edits the Markdoc and JSON files in `src/content`, which Astro validates at build time. Entries reference tags by stable IDs so display names can change without breaking archive URLs. The editor runs in development, and the public build serves static pages. See the [content model](docs/CONTENT-MODEL.md) for schema details.

Format tabs use standard links with viewport prefetching. GitHub Actions checks and builds the site on pushes to `main`, then deploys it to GitHub Pages.
