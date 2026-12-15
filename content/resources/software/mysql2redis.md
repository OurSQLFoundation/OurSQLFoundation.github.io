---
title: "mysql2redis"
link: "https://github.com/dawnbreaks/mysql2redis"
github: "dawnbreaks/mysql2redis"
description: "MySQL UDF that syncs newly inserted or modified rows from MySQL to a Redis cache."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

mysql2redis is a user-defined function library that sends data to Redis from MySQL, typically from triggers, so that a Redis cache stays in sync with MySQL. It is written in C and depends on hiredis, APR and `lib_mysqludf_json`.
