// /llms.txt: a plain-text map of the site for AI agents and assistants (llmstxt.org format).
// Generated from the same data as the pages, so it never goes stale.
import { getCollection } from 'astro:content';
import { properties } from '../data/properties';
import { topics, topicBySlug } from '../data/topics';

const SITE = 'https://waterfallshome.com';

export async function GET() {
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const stays = properties
    .map((p) =>
      [
        `### ${p.name}`,
        `- Page: ${SITE}/stays/${p.slug}/`,
        `- Book: ${p.bookingUrl}`,
        `- Sleeps ${p.sleeps}${p.bedrooms ? `, ${p.bedrooms} bedrooms` : ', studio'}, ${p.baths} ${p.baths === 1 ? 'bath' : 'baths'}`,
        `- About ${p.milesToGate} miles to Yosemite's south entrance; 10 minutes to downtown Oakhurst`,
        `- ${p.summary}`,
        `- Highlights: ${p.highlights.join('; ')}`,
        `- Good to know: ${p.goodToKnow.join(' ')}`,
      ].join('\n'),
    )
    .join('\n\n');

  const storyLines = stories
    .map((s) => `- [${s.data.title}](${SITE}/stories/${s.id}/): ${s.data.description} Topics: ${s.data.tags.map((t) => topicBySlug[t].name).join(', ') || 'none'}.`)
    .join('\n');

  const usedTopics = topics.filter((t) => stories.some((s) => s.data.tags.includes(t.slug)));
  const topicLines = usedTopics.map((t) => `- [${t.name}](${SITE}/stories/topic/${t.slug}/): ${t.description}`).join('\n');

  const body = `# Waterfallshome

> Three vacation rentals in Oakhurst, California, 13 to 15 miles from Yosemite National Park's south entrance (Highway 41). Two share a house built into granite above a waterfall on Nelder Creek; the third is a three-bedroom home with sunset views over the Sierra foothills. Book directly with the hosts at ${SITE}/stays/ (no Airbnb service fee).

Hosts write and maintain this site. Drive times: about 10 minutes to downtown Oakhurst, about 30 minutes to the south entrance, about 1 hour to Yosemite Valley with no traffic. A car is needed.

## Stays

${stays}

## Stories

Local history and trip-planning articles for the area around Yosemite's south entrance.

${storyLines}

## Story topics

${topicLines}

## Optional

- [Full text of all stories](${SITE}/llms-full.txt)
- [About the hosts](${SITE}/about/)
- [Sitemap](${SITE}/sitemap-index.xml)
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
