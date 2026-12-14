---
title: "crystal-mysql"
link: "https://github.com/crystal-lang/crystal-mysql"
github: "crystal-lang/crystal-mysql"
description: "MySQL driver for the Crystal language implemented natively, without external libraries, on top of crystal-db."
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

crystal-mysql is the MySQL driver for the Crystal programming language, implemented natively in Crystal rather than wrapping the C client library. It plugs into crystal-db under the `mysql://` URI.

The native implementation avoids copying data between Crystal and native code and does not block the Crystal thread, which matters for concurrent database access in web servers.

Licensed under MIT.
