---
title: "libmybinlog"
link: "https://github.com/libraz/libmybinlog"
github: "libraz/libmybinlog"
description: "A C++17 library that decodes MySQL and MariaDB binlog bytes into typed events and row values."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
---

libmybinlog reads a binlog file or the event stream of a replication connection you already hold and turns it into typed events and row values, including JSON, GTIDs and compressed events. It has no networking of its own. The API may still change before 1.0.

Licensed under Apache-2.0.
