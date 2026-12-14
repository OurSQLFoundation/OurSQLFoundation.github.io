---
title: "ddl-executor"
link: "https://github.com/bytewatch/ddl-executor"
github: "bytewatch/ddl-executor"
description: "Go library that parses and executes MySQL DDL statements against an in-memory schema, useful for binlog schema tracking."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

ddl-executor is a Go library that parses and executes MySQL DDL statements against schema structures kept in memory: CREATE adds a structure and ALTER modifies it. It can be used for DDL analysis and for tracking table schemas while processing a binlog stream.

Licensed under Apache-2.0.
