---
title: "drizzle-nginx-module"
link: "https://github.com/openresty/drizzle-nginx-module"
github: "openresty/drizzle-nginx-module"
description: "An NGINX upstream module from OpenResty that talks to MySQL and Drizzle directly, with non-blocking queries and connection pooling."
subcategories:
  - Connectors & Drivers
  - Proxies & Traffic Management
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

The module lets NGINX send SQL to MySQL backends using libdrizzle without blocking, with upstream connection pools and load balancing; results can be converted to JSON with rds-json-nginx-module. It's included in OpenResty but not in the NGINX source. BSD-licensed.
