---
title: "docker-mysql-cron-backup"
link: "https://github.com/fradelg/docker-mysql-cron-backup"
github: "fradelg/docker-mysql-cron-backup"
description: "Docker image that runs mysqldump on a cron schedule to back up MySQL or MariaDB databases to a mounted volume."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Docker
pricing:
  - Open Source
---

docker-mysql-cron-backup is a Docker image that runs `mysqldump` periodically through cron inside the container. Backups are saved in `/backup`, which can be a host directory or a Docker volume.

It is configured through environment variables, such as the schedule, the databases to dump, compression and how many backups to keep, and it includes a health check.

Licensed under Apache-2.0.
