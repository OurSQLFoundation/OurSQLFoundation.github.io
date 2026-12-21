---
title: "PlanetScale database-js"
link: "https://github.com/planetscale/database-js"
github: "planetscale/database-js"
description: "A Fetch API-compatible PlanetScale driver for Vitess/MySQL databases, for serverless and edge platforms such as Cloudflare Workers and Vercel Edge Functions that need HTTP connections."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - Vitess
pricing:
  - Open Source
images:
  - logo.png
member: gold
---

database-js connects to PlanetScale's Vitess/MySQL databases over HTTP instead of the MySQL wire protocol, which makes it usable where TCP connections aren't available. It's installed with `npm install @planetscale/database` and licensed under Apache-2.0.
