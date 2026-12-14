---
title: "mha_manager_consul"
link: "https://github.com/arstercz/mha_manager_consul"
github: "arstercz/mha_manager_consul"
description: "Automatic MySQL failover with MHA's masterha_manager, using a Consul cluster to check health from multiple points and avoid false failovers."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
pricing:
  - Open Source
---

mha_manager_consul runs automatic MySQL failover with MHA's `masterha_manager`, but checks MySQL health from multiple points through a Consul cluster. A failover happens only when more than half of the Consul servers see the problem, which avoids failovers caused by network instability on a single path.

Licensed under MIT.
