---
title: "sniffer-agent"
link: "https://github.com/zr-hebo/sniffer-agent"
github: "zr-hebo/sniffer-agent"
description: "Go agent that captures TCP packets, parses MySQL protocol queries and prints them or sends them to Kafka."
subcategories:
  - Monitoring & Observability
compatibility:
  - MySQL
pricing:
  - Open Source
---

sniffer-agent captures MySQL traffic with libpcap and decodes the queries, which it prints to the screen or sends to Kafka. The capture rate can be adjusted dynamically, and the parser and exporter modules can be extended.
