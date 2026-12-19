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

Body in markdown. Use plain, descriptive ## headings only when a story has two or more
distinct parts. No # headings in the body.
```

- `title`: under 60 characters. Plain and specific. Says what the story is about.
- `description`: 120 to 160 characters. It is the Google snippet and the listing text. One or two sentences that make someone want to read.
- `date`: the day you first publish. Never change it later.
- `updated`: set it only when you revise a published story.
- `tags`: one to three, only from this list: `history`, `oakhurst`, `yosemite`, `trip-planning`, `seasons`, `nature`. The build fails on anything else.
- `sources`: at least two. See "Facts" below.
- `featured`: leave it out. The owners choose which story gets the feature slot.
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

Each story answers one clear question a traveler would search, like "how did Oakhurst get its name" or "best time to see Yosemite waterfalls." Readers are on a phone or laptop, usually planning a trip, not standing at the spot.

**Short and modular.** One question per story. When a topic is big, split it into a short series of self-contained stories and link them to each other, instead of writing one long piece.

### Length

- **Default: 300 to 600 words.** Long enough to rank in search and give AI assistants real facts. Short enough to read in two or three minutes.
- **Quick guides** (a single tip, a seasonal note, one place): 150 to 300 words is fine.
- **Over 800 words:** split it into a series unless a human asked for a long piece.
- Existing longer stories (like the Fresno Flats story) stay as they are. Don't shorten published stories unless asked.

### Shape

1. **Hook (one sentence):** the most interesting fact or the direct answer.
2. **Core story:** what happened or what to know, why it matters, and one detail people will remember.
3. **Practical close (when it fits):** where to see it today, how far it is from the houses, what to check before going.

Every story must stand on its own, so a reader can arrive from Google on any story and follow it without reading others first.

### Sentences

- One idea per sentence. Most sentences under 20 words. Use an occasional longer sentence when an explanation needs it.

### Images

- Images are optional. Use only owner-supplied photos (see Copyright). Never add an image just to fill space.
- To add one, set `image: '/photos/<file>.jpg'` and `imageAlt:` in the frontmatter. Write alt text that describes what is in the photo.
- If a story would really benefit from a photo the owners don't have yet, say so in the PR ("A photo of the flume at Fresno Flats Historical Village would help.").

### Links and facts

- Open fast. No throat-clearing.
- **Link to at least one other story** (`/stories/<slug>/`) and to a relevant stay page (`/stays/waterfall-house/`, `/stays/rock-room/`, `/stays/artists-retreat/`) where it fits naturally. Don't add sales pitches. Every story page already ends with a "Stay where the story happened" block.
- Mention real places by full name the first time ("Fresno Flats Historical Village", "Mariposa Grove of Giant Sequoias").
- Distances and drive times must match `src/data/properties.ts`: about 10 minutes to downtown Oakhurst, about 30 minutes to the south entrance, about 1 hour to Yosemite Valley with no traffic.

## Content plan and tracker

The plan lives in the **Social Media Content Tracker** Google Sheet, not in this file:
https://docs.google.com/spreadsheets/d/1LX9QwdEYS02K-ICOwyG4gsWTPK4Ba4uePxYWjhW8hIQ/edit?gid=1516456802

- **Cadence: one story a week.** Pick the "In the Hopper" row with the earliest Date / Target. Skip a week rather than publish something thin.
- **Seasonal stories go out 4 to 6 weeks before the season**, so they are live while people plan trips.
- **Refresh before adding.** Before a seasonal story's season comes around again, update it (dates, rules, photos) and set `updated:` instead of writing a new one.
- **Check the site before drafting.** If a story on the topic already exists in `src/content/stories/`, revise it or pick another row.

### Keep the sheet in sync (required)

Whoever changes a story's state updates its row in the same step. The repo is the source of truth for what is live; the sheet is the plan.

| When | Update the row |
| --- | --- |
| You open a PR | Status `Drafted`; Notes: the PR link |
| A PR is merged | Status `Published`; Date: merge date; Notes: `Live on https://waterfallshome.com/stories/<slug>/` |
| You revise a live story | Notes: what changed and the new `updated:` date |
| A new idea comes up | New row, Status `In the Hopper`, tags from the allowed list, a target date |

Use one row per story. Never delete rows; mark them instead.

## Checklist before opening a PR

- [ ] Branch is not `main`; `npm run build` passes
- [ ] Frontmatter complete; tags only from the allowed list; title under 60 characters; description 120 to 160 characters
- [ ] Every fact traceable to a listed source; disagreements noted; nothing invented
- [ ] No em dashes; none of the banned phrases; active voice
- [ ] Length fits "Structure and SEO" (default 300 to 600 words; split anything over 800 into a series)
- [ ] One question per story; self-contained; one idea per sentence
- [ ] Images only from owner-supplied photos, with alt text; any photo you wish you had is noted in the PR
- [ ] At least one link to another story and one to a stay page, if it fits
- [ ] No copied sentences; at most one short quote per source
- [ ] PR description lists sources and anything unverified
- [ ] Tracker row updated (Status `Drafted`, PR link in Notes)
