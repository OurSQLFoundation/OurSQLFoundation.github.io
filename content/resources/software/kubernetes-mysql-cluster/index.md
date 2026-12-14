---
title: "kubernetes-mysql-cluster (Yolean)"
link: "https://github.com/Yolean/kubernetes-mysql-cluster"
github: "Yolean/kubernetes-mysql-cluster"
description: "Plain Kubernetes manifests for a MariaDB Galera cluster with automatic failover, used in production by its authors."
subcategories:
  - DevOps & Deployment
  - Replication & High Availability
compatibility:
  - MariaDB
  - Galera
deployment:
  - Kubernetes
pricing:
  - Open Source
images:
  - logo.png
---

kubernetes-mysql-cluster is a set of plain Kubernetes manifests from Yolean for running a MariaDB Galera cluster with automatic failover, without an operator. The authors use it in production for modest loads.

It runs three MariaDB pods in a StatefulSet and includes a Prometheus exporter for metrics.

Licensed under Apache-2.0.
