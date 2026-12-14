---
title: "flush_rewriter (MySQL plugin)"
link: "https://github.com/lefred/mysql-plugin-flush_rewriter"
github: "lefred/mysql-plugin-flush_rewriter"
description: "MySQL plugin by lefred that rewrites every FLUSH statement as FLUSH LOCAL so it isn't sent to replicas."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

flush_rewriter is a MySQL server plugin by lefred that rewrites all `FLUSH` statements as `FLUSH LOCAL`, so they aren't written to the binary log and replayed on replicas.

Licensed under GPL-2.0.
