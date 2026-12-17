---
title: "dbdump"
link: "https://github.com/HelgeSverre/dbdump"
github: "HelgeSverre/dbdump"
description: "A fast MySQL dump tool that excludes noisy table data while preserving the complete database structure."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

dbdump makes development copies of production MySQL databases practical. It skips the data of noisy tables such as audit logs, sessions and caches while keeping every table definition, including foreign keys.

It is written in Go and installs with Homebrew, `go install` or prebuilt binaries for macOS and Linux.

Licensed under MIT.
