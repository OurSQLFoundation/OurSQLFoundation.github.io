---
title: "mysql_binlog (Ruby)"
link: "https://github.com/jeremycole/mysql_binlog"
github: "jeremycole/mysql_binlog"
description: "Pure-Ruby library by Jeremy Cole that parses MySQL binary logs into Ruby hashes, one per event."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

mysql_binlog is a library by Jeremy Cole for parsing MySQL binary logs in pure Ruby. It reads a binary log and produces a Ruby hash for each event, with the event type, position, file name, header fields and the event's data, such as the query text of a query event.

It is useful for inspecting binary logs and building change-capture or auditing tools in Ruby. The same author wrote innodb_ruby.
