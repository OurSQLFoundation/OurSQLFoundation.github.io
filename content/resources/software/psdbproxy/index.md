---
title: "psdbproxy"
link: "https://github.com/planetscale/psdbproxy"
github: "planetscale/psdbproxy"
description: "PlanetScale's local MySQL proxy that multiplexes connections to a PlanetScale database over HTTP/2."
subcategories:
  - Proxies & Traffic Management
compatibility:
  - MySQL
  - Vitess
pricing:
  - Open Source
images:
  - logo.png
member: gold
---

psdbproxy from PlanetScale is a local MySQL proxy. It terminates MySQL connections on a local socket and multiplexes them over an HTTP/2 stream to a PlanetScale database. It is a work in progress, intended to be usable both as a library and as a standalone tool.

Licensed under Apache-2.0.
