import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  return rss({
    title: 'Waterfallshome stories',
    description: 'History of Oakhurst, Yosemite and the Sierra foothills.',
    site: context.site,
    items: stories.map((s) => ({
      title: s.data.title,
      description: s.data.description,
      pubDate: s.data.updated ?? s.data.date,
      link: `/stories/${s.id}/`,
    })),
  });
}
