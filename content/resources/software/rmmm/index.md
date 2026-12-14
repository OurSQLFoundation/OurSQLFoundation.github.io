---
title: "rmmm"
link: "https://github.com/EasyPost/rmmm"
github: "EasyPost/rmmm"
description: "EasyPost's Rust MySQL Migration Manager: versioned migrations with rollbacks and a dumped structure file, in a single binary."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

rmmm (Rust MySQL Migration Manager) is a small Rust application from EasyPost for managing MySQL migrations. It compiles to a single binary. Migrations and rollbacks live in `db/migrations/`, the schema structure is dumped to `db/structure.sql`, and `rmmm upgrade` applies or reverts migrations to a chosen version.

Licensed under ISC.
