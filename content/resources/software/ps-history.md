---
title: "ps_history"
link: "https://github.com/greenlion/ps_history"
github: "greenlion/ps_history"
description: "Scripts that periodically snapshot MySQL Performance Schema and sys schema data into history tables."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
pricing:
  - Open Source
---

ps_history creates history tables that match the installed Performance Schema tables and collects snapshots on a schedule, so you can look at trends over time. A `sys_history` schema provides versions of the `sys` views that read from the history tables. It was written by Justin Swanhart.

Licensed under GPL-2.0.
