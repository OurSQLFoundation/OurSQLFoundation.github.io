# Newsletter cover generator

Renders the cover for a monthly OurSQL Newsletter post: 1732×908 PNG, same canvas and layout as the OurSQL Digest covers, but in the site's cyan accent instead of the Digest's violet. Only the issue number and month change between issues.

```bash
tools/newsletter_cover/generate.sh November 2026 3 content/blog/newsletter-03-november-2026/cover.png
```

Arguments: month, year, issue number (optional), output path (optional). Then set `image: "cover.png"` in the post's front matter.

Needs Google Chrome (headless) and network access for the Inter font. To change the design, edit `template.html`; open it in a browser with `?month=December&year=2026&issue=4` to preview.
