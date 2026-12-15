---
title: "Galera Load Balancer (GLB)"
link: "https://github.com/mariadb-corporation/glb"
github: "mariadb-corporation/glb"
description: "Simple TCP connection balancer and load-balancing library from Codership, designed for Galera Cluster."
subcategories:
  - Proxies & Traffic Management
  - Replication & High Availability
compatibility:
  - MySQL
  - MariaDB
  - Galera
pricing:
  - Open Source
---

GLB consists of `glbd`, a TCP proxy daemon, and `libglb`, a library that can be preloaded into an application to balance its outgoing connections. Backend servers can be changed at runtime and drained gracefully, and it uses epoll on Linux for performance. It is commonly used in front of Galera Cluster nodes.

Licensed under GPL-2.0.
