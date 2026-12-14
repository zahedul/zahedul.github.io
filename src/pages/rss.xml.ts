import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { buildPostPath, getPublishedPosts } from '../lib/posts';
import { profile } from '../data/profile';

export const GET: APIRoute = async ({ site }) => {
  const posts = await getPublishedPosts();
  return rss({
    title: `${profile.name} · Writing`,
    description: 'Notes on backend architecture, databases, migrations and leading engineering teams.',
    site: site ?? profile.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: buildPostPath(post),
      categories: post.data.tags,
    })),
  });
};
