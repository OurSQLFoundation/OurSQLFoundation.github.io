---
title: "ProxySQL Agent"
link: "https://github.com/persona-id/proxysql-agent"
github: "persona-id/proxysql-agent"
description: "Go sidecar that keeps a ProxySQL cluster's state consistent in Kubernetes as pods scale."
subcategories:
  - Proxies & Traffic Management
  - DevOps & Deployment
compatibility:
  - MySQL
pricing:
  - Open Source
---

The ProxySQL agent is a small static binary that runs next to ProxySQL pods. As core and satellite pods scale in and out, it updates the cluster membership so the ProxySQL cluster heals itself. A Docker image is published in GitHub Container Registry.

Licensed under BSD-3-Clause.
