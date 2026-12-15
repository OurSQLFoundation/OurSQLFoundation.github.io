---
title: "binlog-parser (Zalora)"
link: "https://github.com/zalora/binlog-parser"
github: "zalora/binlog-parser"
description: "Go tool that parses MySQL row-based binlog files into JSON messages."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

binlog-parser reads a binlog file, queries the database for column names and writes one JSON message per row change to stdout. This makes it easy to build streams of database events for storage or processing. It was written for MySQL 5.6 and should work with MariaDB when GTIDs are not used.

Licensed under MIT.
