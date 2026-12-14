---
title: "MYSQL-BKUP"
link: "https://jkaninda.github.io/mysql-bkup/"
github: "jkaninda/mysql-bkup"
description: "Docker image that backs up, restores and migrates MySQL and MariaDB databases to local disk, S3, Google Cloud Storage, Azure, SFTP or FTP."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Docker
  - Kubernetes
pricing:
  - Open Source
---

MYSQL-BKUP backs up, restores and migrates MySQL and MariaDB databases. It runs as a Docker image, either once, as a scheduled daemon, or as a Kubernetes Job or CronJob.

It detects the server flavor and uses the matching tools: `mariadb-dump` for MariaDB and `mysqldump` for MySQL. Backups are streamed through dump, compression and optional encryption to local storage, Amazon S3 and S3-compatible services, Google Cloud Storage, Azure Blob, SFTP or FTP.

Licensed under MIT.
