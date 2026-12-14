---
title: "backup-all-mysql"
link: "https://github.com/dsteinkopf/backup-all-mysql"
github: "dsteinkopf/backup-all-mysql"
description: "Docker image that regularly backs up all databases of a linked MySQL server to a volume."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Docker
pricing:
  - Open Source
---

backup-all-mysql is a Docker image that regularly dumps every database of a linked MySQL container to the `/var/dbdumps` volume. The interval and an initial delay are set through environment variables.

Licensed under GPL-2.0.
