---
title: "Kine"
link: "https://github.com/k3s-io/kine"
github: "k3s-io/kine"
description: "An etcd shim from the k3s project that runs the etcd API on top of MySQL/MariaDB, PostgreSQL, or SQLite, so Kubernetes can use a SQL database as its datastore."
subcategories:
  - DevOps & Deployment
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Self-Hosted
  - Kubernetes
pricing:
  - Open Source
---

Kine ("Kine is not etcd") translates the etcd API that Kubernetes expects into operations on a relational backend. It's what lets k3s run its control plane on an external MySQL or MariaDB database instead of etcd. Apache-2.0 licensed.
