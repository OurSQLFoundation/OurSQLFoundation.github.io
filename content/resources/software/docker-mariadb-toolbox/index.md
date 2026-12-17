---
title: "Docker MariaDB Toolbox"
link: "https://github.com/panubo/docker-mariadb-toolbox"
github: "panubo/docker-mariadb-toolbox"
description: "A Docker image from Panubo with scripts for common MySQL/MariaDB administration tasks, including backups to S3 and GCS."
subcategories:
  - DevOps & Deployment
  - Backup & Recovery
compatibility:
  - MySQL
  - MariaDB
deployment:
  - Docker
pricing:
  - Open Source
images:
  - logo.png
---

This Docker image bundles scripts for common MySQL and MariaDB administration tasks: backups and restores to and from AWS S3 and Google Cloud Storage, table analysis and checks, conversions and user creation. Backups can be compressed with gzip, bzip2, lz4 or xz, and connections are configured with environment variables or arguments.

The image is published on quay.io and AWS ECR Public and maintained by Panubo, SRE consultants in Sydney.

Licensed under MIT.
