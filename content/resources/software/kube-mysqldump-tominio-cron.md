---
title: "kube-mysqldump-tominio-cron"
link: "https://github.com/cdryzun/kube-mysqldump-tominio-cron"
github: "cdryzun/kube-mysqldump-tominio-cron"
description: "Automated MySQL backups to MinIO or S3 as a Kubernetes CronJob, using a single image with mysqldump and mc."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
deployment:
  - Kubernetes
pricing:
  - Open Source
---

This project runs MySQL backups to MinIO as a Kubernetes CronJob. It needs no operators or sidecars: a single multi-architecture image contains `mysqldump` and the MinIO client `mc`. The documentation is in English and Chinese.

Licensed under MIT.
