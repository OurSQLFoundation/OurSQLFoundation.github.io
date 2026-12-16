---
title: "swoof"
link: "https://github.com/StirlingMarketingGroup/swoof"
github: "StirlingMarketingGroup/swoof"
description: "An ultra fast MySQL table importer written in Go that copies tables between servers through temporary tables."
subcategories:
  - Backup & Recovery
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

swoof imports tables from one MySQL server to another. Because it uses ordinary queries rather than file-level copying, it works across a broad range of MySQL versions.

Instead of overwriting existing tables like a `mysqldump` restore, it writes to a temporary table and swaps it in by drop and rename when the import completes, so long imports don't leave the target table half-filled.

Licensed under MIT.
