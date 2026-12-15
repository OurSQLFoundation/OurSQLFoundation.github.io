---
title: "go-mysql-lock"
link: "https://github.com/sanketplus/go-mysql-lock"
github: "sanketplus/go-mysql-lock"
description: "Go library that provides distributed locks based on MySQL's GET_LOCK."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
pricing:
  - Open Source
---

go-mysql-lock lets several instances of an application backed by the same MySQL server elect one instance to hold a lock and perform a task. It keeps the session alive with a configurable refresh period and lets you cancel a lock attempt with a context.

Licensed under Apache-2.0.
