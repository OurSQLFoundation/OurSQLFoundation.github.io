---
title: "Drasi MySQL Source"
link: "https://github.com/drasi-project/drasi-core/tree/main/components/sources/mysql"
github: "drasi-project/drasi-core"
description: "A Drasi source plugin that streams MySQL binlog changes into Drasi change events for continuous queries."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

This plugin for Drasi, a data change processing platform, reads MySQL's row-based binlog and turns the changes into Drasi source change events. It needs binlog enabled with `binlog_format=ROW` and `binlog_row_image=FULL`.

Licensed under Apache-2.0.
