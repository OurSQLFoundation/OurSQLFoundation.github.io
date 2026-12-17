---
title: "binlog-inspect"
link: "https://github.com/houseme/binlog-inspect"
github: "houseme/binlog-inspect"
description: "A Rust CLI and library for offline inspection of MySQL binary logs, with JSON Lines, text and CSV output."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

binlog-inspect reads local MySQL binlogs, or standard input, one event at a time and decodes them into a typed model. It classifies 27 event types, including GTID events with tags, and writes JSON Lines, text or CSV. Remote HTTP(S) files can be read with an optional feature. Documentation is in English and Chinese.

Licensed under Apache-2.0.
