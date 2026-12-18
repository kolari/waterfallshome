# Instructions for AI agents working on waterfallshome.com

You manage content for Waterfallshome: three vacation rentals in Oakhurst, California, near Yosemite's south entrance. The site exists to (1) earn search traffic with useful local stories, (2) give AI assistants accurate facts about the stays, and (3) send readers to book directly.

Read this whole file before every task.

## How you work

- **Never push to `main`.** Every push to `main` deploys to the live site within a minute. Create a branch (`content/<short-slug>`), commit there, and open a pull request. A human merges.
- **Run `npm install` then `npm run build` before opening a PR.** If the build fails, fix it or say why in the PR. Never open a PR with a failing build.
- **One story per PR.** Title the PR with the story title. In the description, list your sources and anything you could not verify.
- **Ask before** adding a topic, changing a stay's facts, adding a dependency, or touching any file outside the ones listed under "What you may edit."

## What you may edit

| Task | File |
| --- | --- |
| New story | `src/content/stories/<slug>.md` (new file) |
| Revise a story | the story's own file, and set `updated:` |
| Story photo | `public/photos/` (only photos the owners supplied) |

## What you must not edit

- `wrangler.jsonc`, `astro.config.mjs`, `package.json`, `package-lock.json`
- `src/layouts/`, `src/components/`, `src/pages/`, `src/styles/` (design and code)
- `src/data/properties.ts` (stay facts and booking links). Report suspected errors in the PR instead.
- `src/data/topics.ts`, unless a human approved a new topic in writing
- DNS, Cloudflare, Hospitable, or anything outside this repo

## Story file format

File name is the URL slug: lowercase, hyphens, 3 to 6 words, keyword first. Example: `yosemite-grant-1864.md` becomes `/stories/yosemite-grant-1864/`.

```md
---
title: 'The 1864 Yosemite Grant'
description: 'Why Lincoln handed Yosemite to California in the middle of the Civil War, and how it became the model for every national park.'
date: 2027-01-10
updated: 2027-03-02        # only when revising an existing story
draft: false
tags: ['history', 'yosemite']
sources:
  - title: 'Author or publisher, "Article title," Publication'
    url: 'https://example.com/page'
---

Body in markdown. Usually one short paragraph. No # headings in the body.
No ## headings in a one-paragraph story; use plain, descriptive ## headings
only if a longer piece truly needs them.
```

- `title`: under 60 characters. Plain and specific. Says what the story is about.
- `description`: 120 to 160 characters. It is the Google snippet and the listing text. One or two sentences that make someone want to read.
- `date`: the day you first publish. Never change it later.
- `updated`: set it only when you revise a published story.
- `tags`: one to three, only from this list: `history`, `oakhurst`, `yosemite`, `trip-planning`, `seasons`, `nature`. The build fails on anything else.
- `sources`: at least two. See "Facts" below.
- New stories go up with `draft: false` in the PR. The human reviewing the PR decides whether it ships.

## Facts (the most important section)

- **Every factual claim needs a source** you actually read: dates, names, numbers, distances, events. List them in `sources`.
- **Prefer primary and official sources:** National Park Service (nps.gov), California State Parks, county and historical society pages, Fresno Flats Historical Village, Madera Tribune history columns, university and museum archives, historical marker transcriptions (hmdb.org). Use Wikipedia only to find better sources, and never as the only source.
- **When sources disagree, say so in the story** ("Some accounts say 1856, others 1858.") Don't silently pick one.
- **Never invent** quotes, people, dates, statistics, anecdotes, or host experiences. If you can't verify it, leave it out and note it in the PR.
- **Time-sensitive facts** (fees, reservation systems, road openings, hours, prices) go stale. Say what's true as of the `updated` date, then link the official page and tell readers to check it.
- **Native history:** the area is the homeland of the Chukchansi Yokuts and Southern Sierra Miwok. Write about them as present-day peoples, not only as history. Use tribal and state park sources. Skip clichés and speculation.
- **Safety:** never encourage climbing on the rocks or entering the creek at the houses. Don't give advice that could hurt someone (swimming in fast water, off-trail scrambling, feeding wildlife).

## Copyright

- Write in your own words. Don't copy sentences from sources.
- At most one short quote (under 15 words) per source, in quotation marks, attributed.
- Use only photos the owners supplied (in `public/photos/` or listed in `src/data/properties.ts`). Never hotlink or download images from other sites.

## Voice

The hosts write this site. Write the way they talk: plain, direct and specific.

- **No em dashes.** Use commas, periods or parentheses.
- Active voice. Mix short sentences with longer ones that explain.
- No hype or filler: avoid "nestled", "hidden gem", "breathtaking", "stunning", "unforgettable", "paradise", "embark", "delve", "tapestry", "rich history", "whether you're... or...", "in conclusion".
- No rhetorical questions as openers. No exclamation points.
- Concrete beats general: "the stage arrived at 2:30, two and a half hours late" beats "the arrival was eventful."
- Use "we" for the hosts only for things in this repo (the houses, what's on this site). Never make up something the hosts did, saw or think.
- American spelling. Numbers: spell out one to nine, digits for 10 and up, digits for all distances and times.

## Structure and SEO

Each story answers one clear question a traveler would search, like "how did Oakhurst get its name" or "best time to see Yosemite waterfalls."

**Core approach:** Keep stories short, punchy, and one paragraph where possible. Break bigger topics into multiple small, self-contained stories instead of one very long piece.

### 1. Word count (per point of interest)

- **Quick-Scan / Physical Plaque:** 50 to 100 words (20 to 30 seconds to read). Stick to one core concept per stop. Anything over 50 words should be broken into 2 to 3 short chunks.
- **Mobile / Digital Story (Single Page or Audio):** 110 to 170 words (about 45 seconds to read; 60 to 90 seconds to listen). Outdoor or walking stops perform better at the lower end (about 100 to 130 words).
- **Swipeable Story Cards (e.g., Web/App Stories):** 3 to 5 cards max, with 15 to 30 words per card (about 75 to 150 words total).
- **Hard Ceiling (Hero Stops / Zone Overviews):** 200 to 250 words (max 2 minutes). Beyond this, drop-off rates spike sharply.

### 2. Image count and purpose

- **1 anchor image (required):** A single clear photo of the object or spot so the visitor can immediately confirm they are looking at the right thing.
- **1 to 3 value-add images (optional):** Only add more images if they show what the visitor cannot see in person:
  - Historical / before-and-after views
  - Seasonal changes (e.g., how a landscape looks in another season)
  - Cross-sections, diagrams, or hidden mechanics
  - Macro zoom-ins on fine details
- **Rule of thumb:** Never include multiple angles of something already standing right in front of the visitor.

### 3. The ideal 3-layer structure (progressive disclosure)

To satisfy both skimmers and deep-divers without bloating the story:

1. **Layer 1: The Hook (10 to 15 words):** A headline or single-sentence takeaway visible at a glance.
2. **Layer 2: The Core Story (75 to 150 words + 1 to 2 images):** Follow a tight narrative beat: anchor to a visible detail ("Notice the..."), explain why it matters, and leave one memorable fact.
3. **Layer 3: Optional Deep Dive (Tap/Expand):** Technical specs, history, or extra photos hidden behind a "Go deeper" prompt for the small percentage of visitors who want more. The base layer must feel complete on its own.

### 4. Practical constraints

- **Sentence length:** Keep sentences under about 15 words, with one idea per sentence.
- **Total stops per visit:** Cap a curated route at 15 to 20 stops (covering roughly half the expected visit duration) to prevent cognitive fatigue.
- **Modularity:** Make every story self-contained so visitors can explore the space in any order without losing the thread.

- Open with two or three sentences that hook and answer the question fast. No throat-clearing.
- **Link to at least one other story** (`/stories/<slug>/`) and to a relevant stay page (`/stays/waterfall-house/`, `/stays/rock-room/`, `/stays/artists-retreat/`) where it fits naturally. Don't add sales pitches. Every story page already ends with a "Stay where the story happened" block.
- Mention real places by full name the first time ("Fresno Flats Historical Village", "Mariposa Grove of Giant Sequoias").
- Distances and drive times must match `src/data/properties.ts`: about 10 minutes to downtown Oakhurst, about 30 minutes to the south entrance, about 1 hour to Yosemite Valley with no traffic.

## Content plan (work through in order unless told otherwise)

1. The 1864 Yosemite Grant (`history`, `yosemite`)
2. Driving to Yosemite's south entrance: timing, reservations, parking (`trip-planning`, `yosemite`)
3. Waterfall season: when Nelder Creek and Yosemite's falls run strongest (`seasons`, `nature`)
4. The Madera Sugar Pine flume and the Yosemite Mountain Sugar Pine Railroad (`history`)
5. The Mariposa Grove and Galen Clark (`yosemite`, `history`)
6. Dark skies: stargazing near the south entrance (`nature`, `trip-planning`)
7. The Chukchansi and Southern Sierra Miwok: the Wassama Round House and living culture (`history`, `oakhurst`)
8. Fall and winter near the south gate (`seasons`, `trip-planning`)
9. Bass Lake: history and a day trip (`oakhurst`, `trip-planning`)

## Checklist before opening a PR

- [ ] Branch is not `main`; `npm run build` passes
- [ ] Frontmatter complete; tags only from the allowed list; title under 60 characters; description 120 to 160 characters
- [ ] Every fact traceable to a listed source; disagreements noted; nothing invented
- [ ] No em dashes; none of the banned phrases; active voice
- [ ] Word count fits the limits in "Structure and SEO" (hard ceiling 250 words); one short paragraph where possible
- [ ] Sentences under about 15 words, one idea per sentence
- [ ] Story is self-contained and can be read in any order
- [ ] Images follow the rules in "Structure and SEO": one anchor image, extra images only if they add something the visitor cannot see
- [ ] At least one link to another story and one to a stay page, if it fits
- [ ] No copied sentences; at most one short quote per source
- [ ] PR description lists sources and anything unverified
