---
title: "TenangDB"
link: "http://tenangdb.ainun.dev/"
github: "abdullahainun/tenangdb"
description: "Backup automation for MySQL and PostgreSQL with interactive setup, cloud upload via rclone, compression and a Prometheus metrics endpoint."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Docker
pricing:
  - Open Source
---

TenangDB automates MySQL and PostgreSQL backups. It runs with Docker Compose, has an interactive setup, uploads to S3, Google Cloud Storage or Azure through rclone, compresses with gzip, zstd or xz, and exposes Prometheus metrics. Backups are scheduled with cron or a systemd timer on the host.

Licensed under MIT.
