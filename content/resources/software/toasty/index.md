---
title: "Toasty"
link: "https://github.com/tokio-rs/toasty"
github: "tokio-rs/toasty"
description: "Async ORM for Rust from the Tokio project, with models defined as annotated structs and drivers for MySQL, PostgreSQL, SQLite and DynamoDB."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

Toasty is an async ORM for Rust from the Tokio project. Data models are plain Rust structs annotated with `#[derive(toasty::Model)]`, and Toasty generates the query API for them.

It supports SQL databases, MySQL, PostgreSQL and SQLite/Turso, as well as DynamoDB. It does not hide what a database can do: the features it exposes depend on the target database. The MySQL driver crate, `toasty-driver-mysql`, also works with MariaDB.

Licensed under MIT.
