---
title: "AspNetCore.HealthChecks.MySql"
link: "https://github.com/Xabaril/AspNetCore.Diagnostics.HealthChecks"
github: "Xabaril/AspNetCore.Diagnostics.HealthChecks"
description: "ASP.NET Core health check that verifies an application can reach its MySQL server by sending a ping through MySqlConnector."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

AspNetCore.HealthChecks.MySql is part of the Xabaril AspNetCore.Diagnostics.HealthChecks collection. It adds a MySQL check to the ASP.NET Core health checks system, so a MySQL connectivity problem shows up on the application's health endpoint and in orchestrator probes.

It uses the application's `MySqlDataSource` from MySqlConnector, or a connection string, and sends a MySQL ping packet to the server.

Licensed under Apache-2.0.
