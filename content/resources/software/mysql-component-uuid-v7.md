---
title: "mysql-component-uuid_v7"
link: "https://github.com/lefred/mysql-component-uuid_v7"
github: "lefred/mysql-component-uuid_v7"
description: "A MySQL component by lefred that adds UUID v7 functions — generating time-ordered UUIDs and extracting their timestamps."
subcategories:
  - Database Software
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

Built on the MySQL Component Infrastructure, this component adds a `uuid_v7()` function that generates time-ordered UUID version 7 values, which index better than random UUIDs, and `uuid_v7_to_timestamp()` to read the embedded timestamp back. It's installed with `INSTALL COMPONENT`.

lefred publishes related components for UUID v1 and v4, disk size reporting, and VECTOR operations in the same style. Licensed under GPL-2.0.
