---
title: "MySQL OneKey Backup"
link: "https://github.com/funnyzak/mysql-onekey-backup"
github: "funnyzak/mysql-onekey-backup"
description: "A single-file MySQL/MariaDB backup script for Linux and cron with backup verification, expiry cleanup, hooks and notifications."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

MySQL OneKey Backup is a single-file shell script for backing up all, one or several MySQL or MariaDB databases on Linux, usually from cron. Databases can be exported separately or into one SQL file, as SQL, zip or both.

Before publishing a backup it verifies the SQL, zip and SHA256 checksum, and it uses a file lock to stop concurrent runs. It supports pre-, per-database and post-backup hooks and notifications through Apprise, Bark, ntfy, Feishu, WeCom, DingTalk and Gotify. An online generator builds the command, environment variables and crontab. The documentation is in Chinese.

Licensed under MIT.
