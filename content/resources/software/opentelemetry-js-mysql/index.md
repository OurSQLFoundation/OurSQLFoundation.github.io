---
title: "OpenTelemetry Instrumentation for Node.js MySQL Drivers"
link: "https://www.npmjs.com/package/@opentelemetry/instrumentation-mysql2"
github: "open-telemetry/opentelemetry-js-contrib"
description: "OpenTelemetry packages that automatically trace queries made with the mysql and mysql2 drivers in Node.js applications."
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

The OpenTelemetry JavaScript contrib project provides automatic instrumentation for the two main Node.js MySQL drivers: `@opentelemetry/instrumentation-mysql` for `mysql` and `@opentelemetry/instrumentation-mysql2` for `mysql2`.

Once registered, they create spans for queries without code changes, so database calls appear in traces sent to any OpenTelemetry-compatible backend. Both are also included in the `@opentelemetry/auto-instrumentations-node` bundle. They are among the most downloaded MySQL-related packages on npm.

Licensed under Apache-2.0.
