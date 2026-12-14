---
title: "msql-srv"
link: "https://docs.rs/msql-srv"
github: "jonhoo/msql-srv"
description: "Rust bindings for emulating a MySQL/MariaDB server, so a new database or caching layer can be tested with existing MySQL applications and clients."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

msql-srv handles the MySQL wire protocol and delegates authentication, queries, and prepared statements to your own code, letting existing applications talk to a custom backend as if it were MySQL. Apache-2.0 licensed.
