---
title: "What Is the Fastest Database? Open-Source Benchmarking with HammerDB"
description: "Benchmark numbers are easy to produce and hard to trust. Steve Shaw, creator of HammerDB, shows how an open, standard benchmark suite makes database performance results comparable and reproducible — and what's new in HammerDB v6.0."
date: 2026-12-03T10:00:00-05:00
time_display: "10:00 AM ET · 16:00 CET"
registration_url: "https://us06web.zoom.us/webinar/register/WN_vxFUnMo2T8W82JYzm9j8fA"
video_url: "https://youtu.be/2P-MrZdy7es"
video_id: "2P-MrZdy7es"
slides_pdf: "fastest-database-hammerdb-slides.pdf"
images:
  - banner.jpg
speakers:
  - name: "Steve Shaw"
    role: "Founder, HammerDB"
    photo: "speaker-steve.jpg"
    profile: "/resources/member-directory/people/steve-shaw/"
    linkedin: "https://www.linkedin.com/in/steve-shaw-80b6aa20/"
---

Which database is the fastest? Anyone can produce a benchmark result — the hard part is producing one that others can trust, repeat, and compare. Without a common reference, numbers from different tests tell you very little.

[HammerDB](/resources/software/hammerdb/) is an open source benchmarking suite hosted by the Transaction Processing Performance Council (TPC) through its TPC-OSS initiative. It runs transactional and analytical workloads against MySQL, MariaDB, PostgreSQL, Oracle, SQL Server, and IBM Db2, on both Windows and Linux. In this session, Steve Shaw, its creator, explains how to use it to measure database performance in a way that holds up. He covers HammerDB v6.0, including:

- automated CI testing and comparative performance profiles
- session-history-style views for MySQL, MariaDB, and PostgreSQL that show what the database was waiting on during a run
- reports you can share with TPC-OSS, for transparency and reproducibility

Steve also looks at how this kind of rigorous, open benchmarking helps database engineers find and fix real bottlenecks — as it has for MariaDB.
