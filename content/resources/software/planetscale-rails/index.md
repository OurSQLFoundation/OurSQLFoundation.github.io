---
title: "planetscale_rails"
link: "https://github.com/planetscale/planetscale_rails"
github: "planetscale/planetscale_rails"
description: "Rake tasks for running Rails schema migrations against PlanetScale database branches."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
  - Vitess
pricing:
  - Open Source
images:
  - logo.png
member: gold
---

`planetscale_rails` adds rake tasks such as `psdb:migrate`, `psdb:rollback` and `psdb:schema:load`. Developers use local MySQL for development, then create a PlanetScale branch and run migrations against it before opening a deploy request. It is for PlanetScale's Vitess databases.

Licensed under Apache-2.0.
