---
title: "brudi"
link: "https://github.com/mittwald/brudi"
github: "mittwald/brudi"
description: "Mittwald's backup tool that runs mysqldump, pg_dump, mongodump or tar and saves the result with restic in one step, configured by YAML."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
  - Kubernetes
pricing:
  - Open Source
images:
  - logo.png
---

brudi creates backups from a chosen source and saves them with restic in one step, so you don't have to write backup scripts. Under the hood it uses `mysqldump`, `mongodump`, `pg_dump`, `tar` and `restic`, configured through a simple YAML file.

It can also restore data from backups, for MySQL through `mysqlrestore`.

Licensed under MIT.
