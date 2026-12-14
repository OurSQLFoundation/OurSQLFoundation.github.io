---
title: "cfn-mysql-user-provider"
link: "https://github.com/binxio/cfn-mysql-user-provider"
github: "binxio/cfn-mysql-user-provider"
description: "CloudFormation custom resource provider from binx.io that creates MySQL users and databases on Amazon RDS."
subcategories:
  - DevOps & Deployment
  - Security
compatibility:
  - MySQL
  - RDS MySQL
pricing:
  - Open Source
images:
  - logo.png
---

CloudFormation can create MySQL servers on Amazon RDS but not the users and databases inside them. This custom resource provider from binx.io adds a `Custom::MySQLUser` resource that provisions MySQL users and databases as part of a stack.

Licensed under Apache-2.0.
