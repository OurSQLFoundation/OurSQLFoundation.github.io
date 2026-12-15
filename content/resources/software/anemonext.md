---
title: "anemonext"
link: "https://github.com/yoku0825/anemonext"
github: "yoku0825/anemonext"
description: "Wrapper that feeds MySQL slow logs to pt-query-digest in small slices and graphs the results in a browser."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
pricing:
  - Open Source
---

anemonext splits a slow log into small time slices before running `pt-query-digest`, so query statistics plot correctly over time, and stores the results in MySQL for a web UI. It is the successor of anemoeater and replaces Box Anemometer. It runs with Docker; the documentation is in Japanese.

Licensed under GPL-2.0.
