---
title: "MHA (Master High Availability Manager)"
link: "https://github.com/yoshinorim/mha4mysql-manager"
description: "A long-standing set of Perl tools by Yoshinori Matsunobu for automated MySQL primary failover and fast planned switchovers."
subcategories:
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
---

MHA monitors a MySQL primary and, when it fails, promotes a replica, applies the relay logs it can recover so replicas end up consistent, and reconfigures the rest of the topology, usually within seconds. It also handles planned online switchovers. The tools are split into a manager package and a node package installed on each MySQL host.

MHA was written by Yoshinori Matsunobu and was widely used before tools such as Orchestrator and InnoDB Cluster appeared. It is released under GPL-2.0.
