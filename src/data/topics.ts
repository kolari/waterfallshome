// Story topics. Each topic gets its own page at /stories/topic/<slug>/.
// To add a topic, add it here, then use its slug in a story's `tags` list.
// The description shows on the topic page and in search results, so write it for a reader.

export const topics = [
  {
    slug: 'history',
    name: 'History',
    description: 'How the foothills south of Yosemite were settled, logged, mined and renamed, and who was here first.',
  },
  {
    slug: 'oakhurst',
    name: 'Oakhurst',
    description: 'The town ten minutes from our houses: where to eat, what to see, and how it got here.',
  },
  {
    slug: 'yosemite',
    name: 'Yosemite',
    description: 'The park through the south entrance: Mariposa Grove, Wawona, Glacier Point and the valley.',
  },
  {
    slug: 'trip-planning',
    name: 'Trip planning',
    description: 'Practical guides for a stay near Yosemite’s south gate: drive times, reservations, crowds and timing.',
  },
  {
    slug: 'seasons',
    name: 'Seasons',
    description: 'What each time of year brings: waterfall peak, wildflowers, fall color, snow and road closures.',
  },
  {
    slug: 'nature',
    name: 'Nature and night skies',
    description: 'Creeks, granite, oaks, wildlife and the dark skies over the Sierra foothills.',
  },
] as const;

export type TopicSlug = (typeof topics)[number]['slug'];
export const topicSlugs = topics.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];
export const topicBySlug = Object.fromEntries(topics.map((t) => [t.slug, t])) as Record<TopicSlug, (typeof topics)[number]>;
