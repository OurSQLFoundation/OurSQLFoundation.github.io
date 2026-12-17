---
title: "superset-cluster"
link: "https://github.com/szachovy/superset-cluster"
github: "szachovy/superset-cluster"
description: "A highly available Apache Superset deployment backed by MySQL InnoDB Cluster, without Kubernetes."
subcategories:
  - DevOps & Deployment
  - Replication & High Availability
compatibility:
  - MySQL
deployment:
  - Docker
pricing:
  - Open Source
---

superset-cluster deploys Apache Superset with MySQL InnoDB Cluster as its metadata store so business intelligence survives multiple node failures. It encrypts data in transit, supports maintenance without downtime and does not need Kubernetes. Nodes run Docker on Ubuntu 22.04 and are managed over SSH.

Licensed under Apache-2.0.
