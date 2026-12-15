---
title: "mysql_common (Rust)"
link: "https://github.com/blackbeam/rust_mysql_common"
github: "blackbeam/rust_mysql_common"
description: "Rust crate with MySQL and MariaDB protocol primitives, value conversions and binlog packet parsers."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

mysql_common is the foundation of the Rust `mysql` and `mysql_async` crates. It defines protocol constants, implements authentication plugins (`caching_sha2_password`, `mysql_native_password`), parses protocol packets including binlog packets, converts between MySQL values and Rust types, and provides `FromRow`/`FromValue` derive macros.

Licensed under Apache-2.0.
