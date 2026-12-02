import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Parser from 'rss-parser';
import TurndownService from 'turndown';

const POSTS_DIR = 'src/content/posts';
const SUBSTACK_URL_LINE = /^substackUrl: "(.+)"$/m;

const htmlToMarkdown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-' });
htmlToMarkdown.remove((node) => node.nodeName === 'DIV' && node.className.includes('subscription-widget'));

export function slugFromLink(link) {
  return new URL(link).pathname.split('/').filter(Boolean).pop();
}

export function postFileContent(item) {
  const frontmatter = [
    '---',
    `title: ${JSON.stringify(item.title.trim())}`,
    `pubDate: "${new Date(item.isoDate).toISOString()}"`,
    'draft: false',
    `substackUrl: "${item.link}"`,
    '---',
  ].join('\n');
  const body = htmlToMarkdown.turndown(item['content:encoded']).trim();
  return `${frontmatter}\n\n${body}\n`;
}

async function fetchFeedItems(feedUrl) {
  const response = await fetch(feedUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (feed sync)' } });
  if (!response.ok) throw new Error(`Feed request failed: ${response.status} ${feedUrl}`);
  const feed = await new Parser().parseString(await response.text());
  return feed.items;
}

async function substackUrlBySlug() {
  const fileNames = (await readdir(POSTS_DIR)).filter((name) => name.endsWith('.md'));
  const entries = await Promise.all(
    fileNames.map(async (name) => {
      const text = await readFile(path.join(POSTS_DIR, name), 'utf8');
      return [path.basename(name, '.md'), text.match(SUBSTACK_URL_LINE)?.[1]];
    }),
  );
  return new Map(entries);
}

async function main() {
  const feedUrl = process.env.SUBSTACK_FEED;
  if (!feedUrl) throw new Error('SUBSTACK_FEED is not set');

  const items = await fetchFeedItems(feedUrl);
  const existing = await substackUrlBySlug();
  const written = [];

  for (const item of items) {
    const slug = slugFromLink(item.link);
    if (existing.get(slug) === item.link) continue;
    if (existing.has(slug)) throw new Error(`Slug "${slug}" is already used by a non-Substack post`);
    await writeFile(path.join(POSTS_DIR, `${slug}.md`), postFileContent(item));
    written.push(slug);
  }

  console.log(`Feed items: ${items.length}, new posts written: ${written.length}`);
  written.forEach((slug) => console.log(`  + ${slug}`));
}

await main();
