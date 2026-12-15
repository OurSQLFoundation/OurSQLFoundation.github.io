---
title: "mymon"
link: "https://github.com/open-falcon/mymon"
github: "open-falcon/mymon"
description: "MySQL monitoring plugin for Open-Falcon that collects global status, variables, replica status and InnoDB status."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
pricing:
  - Open Source
---

mymon (MySQL-Monitor) is the agent Open-Falcon uses to monitor MySQL. It collects global status, global variables, replica status and InnoDB status, and can measure replication lag with `pt-heartbeat` in addition to `Seconds_Behind_Master`. It is written in Go; the documentation is in Chinese.

Licensed under Apache-2.0.
