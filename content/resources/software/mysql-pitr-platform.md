---
title: "MySQL PITR Platform"
link: "https://github.com/xiaoweizano/mysql-pitr"
github: "xiaoweizano/mysql-pitr"
description: "A point-in-time recovery platform for MySQL built on go-mysql that archives binlogs and reverses accidental DELETE and UPDATE."
subcategories:
  - Backup & Recovery
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

This platform continuously archives MySQL binary logs and lets you browse transactions from any point in time. It can reverse an accidental DELETE into INSERT statements from the row image and roll back UPDATE statements to the before-image values. It is built on go-mysql, with documentation in English and Chinese.

Licensed under GPL-3.0.
