---
title: "explain-analyzer"
link: "https://preetam.github.io/explain-analyzer/"
github: "Preetam/explain-analyzer"
description: "A web-based analyzer for MySQL and PostgreSQL JSON EXPLAIN output that renders the plan as a table and comments on full scans and index usage."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
pricing:
  - Open Source
---

Paste the output of `EXPLAIN FORMAT=JSON` and explain-analyzer shows it as a table, with notes on how to read it — full table scans, index usage, and similar — plus an experimental scalability analysis. It detects the dialect automatically and also accepts PostgreSQL's `EXPLAIN (FORMAT JSON)`.

It runs in the browser from GitHub Pages or locally with npm, and is open source under the BSD-2-Clause license.
