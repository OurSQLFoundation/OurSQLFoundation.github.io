---
title: "DungBeetle"
link: "https://github.com/zerodha/dungbeetle"
github: "zerodha/dungbeetle"
description: "A lightweight distributed job server from Zerodha for queuing and asynchronously running large numbers of SQL read jobs, such as reports, against MySQL, PostgreSQL, and ClickHouse."
subcategories:
  - Data Warehouse & Analytics
compatibility:
  - MySQL
deployment:
  - Self-Hosted
pricing:
  - Open Source
images:
  - logo.png
---

DungBeetle is built for user-facing report generation: requests are queued and results returned asynchronously, so thousands of concurrent report requests don't overload a large source database. It reads SQL from `.sql` files, exposes an HTTP API for managing jobs, distributes work through a broker such as Redis or AMQP, and stores results in MySQL or PostgreSQL. A single Go binary, MIT-licensed.
