---
title: "mymagicdump"
link: "https://github.com/trustservers-hosting/mymagicdump"
github: "trustservers-hosting/mymagicdump"
description: "A fast and feature-rich mysqldump wrapper that supercharges your MySQL backup workflow with useful enhancements."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

mymagicdump wraps `mysqldump` to back up several databases in one command with pattern-based filtering. It can exclude tables by pattern, dump only the schema of some tables, compress to tar.gz, tar.bz2 or zip, and write one file per database or a single file.

It also retries on transient connection errors, can remove `DEFINER` clauses for restores on other servers, and shows a progress bar with size estimation and a dry-run mode.

Licensed under GPL-3.0.
