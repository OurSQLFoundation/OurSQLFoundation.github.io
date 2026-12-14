---
title: "CloudPirates MariaDB Helm Chart"
link: "https://artifacthub.io/packages/helm/cloudpirates-mariadb/mariadb"
github: "CloudPirates-io/helm-charts"
description: "Free Helm chart that deploys MariaDB on Kubernetes as a single node or as a Galera cluster, from CloudPirates' public chart collection."
subcategories:
  - DevOps & Deployment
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

CloudPirates publishes free Helm charts for commonly used software, and its MariaDB chart deploys MariaDB as a StatefulSet on Kubernetes with extensive configuration options.

It supports single-node deployments and multi-node Galera clusters for high availability and automatic failover. The chart is installed from an OCI registry: `helm install my-mariadb oci://registry-1.docker.io/cloudpirates/mariadb`.

Licensed under Apache-2.0.
