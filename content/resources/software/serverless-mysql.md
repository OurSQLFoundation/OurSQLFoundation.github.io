---
title: "Serverless MySQL"
link: "https://github.com/jeremydaly/serverless-mysql"
github: "jeremydaly/serverless-mysql"
description: "A Node.js module that manages MySQL connections at serverless scale, wrapping mysql2 to monitor and clean up connections so functions don't exhaust the server."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - RDS MySQL
pricing:
  - Open Source
---

Serverless MySQL adds a connection management layer to the mysql2 module: it monitors the number of connections, kills sleeping ones, and retries on "too many connections" errors. It also adds async/await support and simpler transactions. It's tested with Amazon RDS MySQL and Aurora. MIT-licensed.
