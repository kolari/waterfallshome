# waterfallshome.com

The main site for Waterfallshome: property pages, local guides and history stories. Bookings happen on the Hospitable site at book.waterfallshome.com. This site links there.

Built with [Astro](https://astro.build). Static output, no server, no database.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Where things live

| What | File |
| --- | --- |
| Property names, copy, photos, booking links | `src/data/properties.ts` |
| Stories (blog posts) | `src/content/stories/*.md` |
| Homepage | `src/pages/index.astro` |
| About page (fill in your story) | `src/pages/about.astro` |
| Colors and fonts | `src/styles/global.css` |
| Header, footer, SEO tags | `src/layouts/Base.astro` |

## Add a story

Create `src/content/stories/your-slug.md`:

```md
---
title: 'The 1864 Yosemite Grant'
description: 'One or two sentences. This is also the Google snippet.'
date: 2027-01-10
updated: 2027-03-02   # optional: set when you revise the story
draft: false
tags: ['history', 'yosemite']
sources:
  - title: 'Source name'
    url: 'https://example.com'
---

Your text here. Use ## for section headings.
```

Pick `tags` from the topics in `src/data/topics.ts` (history, oakhurst, yosemite, trip-planning, seasons, nature). Each topic with at least one story gets its own page at `/stories/topic/<slug>/` and a filter button on the Stories page. To add a new topic, add it to that file.

Set `draft: true` to keep a post off the site while you work on it. Every story gets an "Our stays" block at the end, a sitemap entry and an RSS item automatically.

## Photos

Photos currently load from Hospitable's image CDN (`assets.hospitable.com`). That works, but if you ever leave Hospitable those links die. To self-host, put files in `public/photos/` and point `src/data/properties.ts` at `/photos/your-file.jpg`.

## Deploy on Cloudflare Pages

1. Push this repo to GitHub.
2. Cloudflare dashboard: Workers & Pages > Create > Pages > Connect to Git. Pick this repo.
3. Framework preset: Astro. Build command `npm run build`. Output directory `dist`.
4. After the first deploy, open the project's Custom domains tab and add `waterfallshome.com` and `www.waterfallshome.com`. Cloudflare creates the DNS records.
5. Leave the `book` CNAME alone. It must stay DNS only (grey cloud) for Hospitable.

Every push to `main` redeploys the site.

## For AI agents

`/llms.txt` is a plain-text summary of the stays (sleeps, distances, highlights, booking links) and an index of stories. `/llms-full.txt` holds the full text of every story. Both rebuild from the same data as the pages, so they stay current with no extra work.
