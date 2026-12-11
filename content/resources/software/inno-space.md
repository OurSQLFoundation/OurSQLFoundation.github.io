---
title: "Inno_space"
link: "https://github.com/baotiao/inno_space"
github: "baotiao/inno_space"
description: "A command-line tool for reading InnoDB .ibd files directly — inspect pages, dump records, extract SDI, and remove corrupt pages so a damaged MySQL instance can start again."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

Inno_space parses InnoDB tablespace files to show detailed table information, read all blocks or a specific one, dump records, and extract the data dictionary (SDI) using ibd2sdi. When a MySQL server won't start because of corrupt pages, it can delete them and update page checksums so the database can start and the remaining data can be recovered. GPL-2.0 licensed.
