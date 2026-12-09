---
title: "innodb-java-reader"
link: "https://github.com/alibaba/innodb-java-reader"
github: "alibaba/innodb-java-reader"
description: "A Java library and command-line tool from Alibaba that reads MySQL InnoDB .ibd data files directly — examining pages, looking up records by key, and dumping tables without a running server."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
images:
  - logo.png
---

innodb-java-reader is a read-only Java implementation of the InnoDB file format. With the library or the CLI you can examine page information, look up records by primary or secondary key, run range queries, read records by page number, and dump table data, all straight from the `.ibd` files.

It supports MySQL 5.6, 5.7, and 8.0 tables using the COMPACT or DYNAMIC row format, with `innodb_file_per_table` enabled and a 16K page size. It's published to Maven Central and licensed under Apache-2.0; the last release was in 2020.
