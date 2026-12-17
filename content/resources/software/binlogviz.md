---
title: "BinlogViz"
link: "https://github.com/Fanduzi/BinlogVisualizer"
github: "Fanduzi/BinlogVisualizer"
description: "A fast CLI for MySQL and MariaDB ROW binlog analysis: hot tables, write shapes and before/after comparisons."
subcategories:
  - Replication & High Availability
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

BinlogViz is a local command-line tool for DBAs who need quick answers from real binlog files, such as which tables absorb the most writes. In one pass it summarizes hot tables and write shapes and compares before/after images, with HTML reports. It counts ROW images only, so STATEMENT and MIXED binlogs are not fully analyzed.

Licensed under Apache-2.0.
