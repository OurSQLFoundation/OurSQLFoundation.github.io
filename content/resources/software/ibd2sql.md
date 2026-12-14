---
title: "ibd2sql"
link: "https://github.com/ddcw/ibd2sql"
github: "ddcw/ibd2sql"
description: "A Python tool that converts MySQL InnoDB .ibd files into SQL, for recovering data when only the data files remain or after a table was dropped or truncated."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

ibd2sql parses the data in InnoDB tablespace files and writes it out as SQL statements, so data can be recovered from a partial set of .ibd files, or from what's left on disk after `DROP` or `TRUNCATE`. It's also useful for learning the InnoDB file format. Written in Python 3 and licensed under GPL-3.0.
