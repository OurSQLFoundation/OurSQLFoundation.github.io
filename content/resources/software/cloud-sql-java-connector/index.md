---
title: "Cloud SQL Java Connector"
link: "https://github.com/GoogleCloudPlatform/cloud-sql-jdbc-socket-factory"
github: "GoogleCloudPlatform/cloud-sql-jdbc-socket-factory"
description: "Google's Java libraries that add IAM-based authorization and encryption when connecting to Cloud SQL for MySQL, over JDBC or R2DBC."
subcategories:
  - Connectors & Drivers
  - Security
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

The Cloud SQL Connector for Java is a set of libraries from Google that provide IAM-based authorization and encryption when connecting to a Cloud SQL instance, without managing SSL certificates or IP allow lists.

It plugs into JDBC and R2DBC drivers as a socket factory, including MySQL Connector/J for Cloud SQL for MySQL. It does not create a network path to the instance; that still has to exist.

Licensed under Apache-2.0.
