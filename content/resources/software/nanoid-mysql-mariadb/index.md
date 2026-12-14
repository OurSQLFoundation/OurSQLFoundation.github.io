---
title: "Nano ID for MySQL/MariaDB"
link: "https://github.com/viascom/nanoid-mysql-mariadb"
github: "viascom/nanoid-mysql-mariadb"
description: "Tiny, secure, URL-friendly unique string ID generator implemented as a MySQL or MariaDB function."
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

This project implements Nano ID as a MySQL or MariaDB function. IDs use the `RANDOM_BYTES()` generator and a larger alphabet than UUIDs, so they are 21 characters instead of 36 and safe to use in clusters.

Licensed under Apache-2.0.
