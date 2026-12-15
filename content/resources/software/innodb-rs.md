---
title: "InnoDB_rs"
link: "https://github.com/Codetector1374/InnoDB_rs"
github: "Codetector1374/InnoDB_rs"
description: "Rust toolkit for recovering data from deleted MySQL databases by extracting InnoDB pages."
subcategories:
  - Backup & Recovery
compatibility:
  - MySQL
pricing:
  - Open Source
---

InnoDB_rs scans files or whole block devices for InnoDB pages and extracts them by index or tablespace, then helps rebuild the rows. It was written to recover a MySQL 8.0 database and also serves as an implementation of the InnoDB on-disk format in Rust. It is in early development.
