---
title: "Vert.x MySQL Client"
link: "https://vertx.io/docs/vertx-mysql-client/java/"
github: "eclipse-vertx/vertx-sql-client"
description: "Eclipse Vert.x's reactive, non-blocking MySQL client for Java, also usable with MariaDB."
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

The Reactive MySQL Client is part of Eclipse Vert.x's SQL client family. It is a non-blocking client for MySQL that implements the MySQL protocol directly, without JDBC, and is designed for high throughput with a small number of threads.

It provides connection pooling, prepared queries, batches, transactions and cursors, with APIs for Vert.x futures as well as RxJava and Mutiny. It is the MySQL client used by Quarkus's reactive datasources and also works with MariaDB.

Licensed under Apache-2.0 or EPL-2.0.
