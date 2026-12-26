# Writing a blog article

Each file in `content/blog` is one article. The file name becomes the address:
`my-article.md` appears at `/blog/my-article`. The blog page, sitemap, reading
time and search data update by themselves.

```
---
title: The headline
seoTitle: Optional shorter title for Google
description: One or two sentences for Google and shared links
answer: The short answer shown at the top of the article
category: Launch Videos, Podcasting or Distribution
cover: bars, calendar, checklist, formats, frames, guests, hub, mic, mixer, path, phone, rocket, same, script, signal, split, thumbs, tiers, timeline, wave or webinar
date: 2026-12-26
author: Optional, when it isn’t Prem Mishra (add new people to lib/authors.js)
updated: Optional date of a later change
order: Optional number, to sort articles from the same day
---
A paragraph. Leave an empty line between blocks. **Bold** and [links](/podcasting) work.

## A section heading

- A bullet point

1. A numbered point

> A pull quote

| Column | Column |
| --- | --- |
| Cell | Cell |

## FAQ

### A question?
Its answer, in one paragraph.
```

The newest article is the large one at the top of the blog page.
