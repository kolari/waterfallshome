// /llms-full.txt: every published story in full, as markdown, for AI agents.
import { getCollection } from 'astro:content';
import { topicBySlug } from '../data/topics';

const SITE = 'https://waterfallshome.com';

export async function GET() {
  const stories = (await getCollection('stories', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const parts = stories.map((s) => {
    const sources = s.data.sources.map((x) => `- ${x.title}: ${x.url}`).join('\n');
    return [
      `# ${s.data.title}`,
      `URL: ${SITE}/stories/${s.id}/`,
      `Last updated: ${(s.data.updated ?? s.data.date).toISOString().slice(0, 10)}`,
      `Topics: ${s.data.tags.map((t) => topicBySlug[t].name).join(', ')}`,
      '',
      `> ${s.data.description}`,
      '',
      (s.body ?? '').trim(),
      sources ? `\n## Sources\n\n${sources}` : '',
    ].join('\n');
  });

  const body = `# Waterfallshome stories (full text)\n\nStays near Yosemite's south entrance: ${SITE}/stays/\n\n---\n\n${parts.join('\n\n---\n\n')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
