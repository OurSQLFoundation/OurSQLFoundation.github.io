---
title: "Spring AI MariaDB Vector Store"
link: "https://docs.spring.io/spring-ai/reference/api/vectordbs/mariadb.html"
github: "spring-projects/spring-ai"
description: "Spring AI vector store that keeps document embeddings in MariaDB 11.7+ and runs similarity search with its vector indexes."
subcategories:
  - AI & Ecosystem Skills
compatibility:
  - MariaDB
pricing:
  - Open Source
images:
  - logo.png
---

Spring AI's `MariaDBVectorStore` stores document embeddings in MariaDB and performs similarity searches on them. It relies on MariaDB Vector, part of MariaDB 11.7, which provides vector indexes with cosine similarity and Euclidean distance.

It is set up through Spring Boot auto-configuration and works with a MariaDB server, the Docker image or MariaDB SkySQL. Embeddings are produced by whichever embedding model the application configures.

Licensed under Apache-2.0.
