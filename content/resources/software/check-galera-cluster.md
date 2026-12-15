---
title: "check_galera_cluster"
link: "https://github.com/fridim/nagios-plugin-check_galera_cluster"
github: "fridim/nagios-plugin-check_galera_cluster"
description: "Nagios plugin that monitors Galera Cluster size, node state and flow control."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
  - Galera
pricing:
  - Open Source
---

check_galera_cluster raises warnings and critical alerts when the number of cluster nodes drops below a threshold, when flow control is paused for too long or when a node is not primary. It can also keep a state file to detect disconnected nodes.
