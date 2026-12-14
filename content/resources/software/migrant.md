---
title: "Migrant"
link: "https://github.com/jaemk/migrant"
github: "jaemk/migrant"
description: "Rust migration manager for MySQL, PostgreSQL and SQLite, configured with a Migrant.toml file."
subcategories:
  - Schema Management & Migration
compatibility:
  - MySQL
pricing:
  - Open Source
---

Migrant is a basic migration manager written in Rust, built on the `migrant_lib` library. It manages migrations under a project's `migrations/` directory, configured through a `Migrant.toml` file, and records applied migrations in a database table.

Database support is enabled through build features for MySQL, PostgreSQL and SQLite.

Licensed under MIT.
