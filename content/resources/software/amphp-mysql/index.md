---
title: "amphp/mysql"
link: "https://github.com/amphp/mysql"
github: "amphp/mysql"
description: "An asynchronous, non-blocking MySQL client for PHP 8.1+, written in pure PHP, with transparent connection pooling and prepared statements."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

amphp/mysql is part of AMPHP, a collection of event-driven PHP libraries built around fibers. It implements the MySQL client protocol entirely in PHP, with no extensions required, and runs queries concurrently by spreading them across a pool of connections.

It supports TLS and compression, parameterized prepared statements, nested transactions with commit and rollback hooks, and unbuffered results for large result sets. It installs with Composer and is MIT-licensed.
