---
title: "OCaml-MariaDB"
link: "https://github.com/ocaml-community/ocaml-mariadb"
github: "ocaml-community/ocaml-mariadb"
description: "OCaml bindings to MariaDB's client library with both the blocking API and MariaDB's nonblocking API."
subcategories:
  - Connectors & Drivers
compatibility:
  - MySQL
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

OCaml-MariaDB provides Ctypes-based OCaml bindings to the MariaDB client library. It exposes the traditional blocking MySQL API through `Mariadb.Blocking` and MariaDB's nonblocking API through `Mariadb.Nonblocking`, which can be integrated with Lwt or Async.

Licensed under MIT.
