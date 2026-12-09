---
title: "Cloud SQL Auth Proxy"
link: "https://cloud.google.com/sql/docs/mysql/sql-proxy"
github: "GoogleCloudPlatform/cloud-sql-proxy"
description: "Google's utility for secure, IAM-authorized connections to Cloud SQL for MySQL without managing SSL certificates or authorized networks."
subcategories:
  - Security
  - Connectors & Drivers
compatibility:
  - MySQL
deployment:
  - Self-Hosted
  - Docker
  - Kubernetes
pricing:
  - Open Source
images:
  - logo.png
---

The Cloud SQL Auth Proxy runs next to an application and opens encrypted connections to Cloud SQL instances, using IAM to decide who can connect. It also supports automatic IAM database authentication for MySQL.

The README notes that it does not currently support Unix domain socket connections to MySQL 8.4 instances because of the caching_sha2_password authentication plugin. Released by Google under Apache-2.0.
