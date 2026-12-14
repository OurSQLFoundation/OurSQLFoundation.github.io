---
title: "MariaDB Backup to S3"
link: "https://capcom6.github.io/mariadb-backup-s3/"
github: "capcom6/mariadb-backup-s3"
description: "CLI tool for physical or logical MariaDB backups, compressed and optionally encrypted, stored locally or in S3-compatible or FTP storage."
subcategories:
  - Backup & Recovery
compatibility:
  - MariaDB
deployment:
  - Self-Hosted
  - Docker
pricing:
  - Open Source
---

MariaDB Backup to S3 backs up MariaDB (physically with `mariadb-backup` or logically with `mariadb-dump`) and MongoDB databases. Backups are compressed, optionally encrypted client-side with AES-256-GCM, and uploaded to S3-compatible storage, FTP or a local filesystem.

Licensed under Apache-2.0.
