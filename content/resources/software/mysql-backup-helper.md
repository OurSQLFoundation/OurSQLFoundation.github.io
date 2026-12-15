---
title: "MySQL Backup Helper"
link: "https://github.com/aliyun/mysql-backup-helper"
github: "aliyun/mysql-backup-helper"
description: "Go tool from Alibaba Cloud for Percona XtraBackup physical backups with compression, streaming and upload to OSS."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

MySQL Backup Helper runs XtraBackup and uploads the backup to Alibaba Cloud OSS, or streams it to another host, with zstd or qpress compression. It connects over TCP only, so no local `mysql` client or socket is needed. The documentation is in Chinese.

Licensed under MIT.
