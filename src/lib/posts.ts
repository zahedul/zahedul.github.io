import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

const WORDS_PER_MINUTE = 220;

// Drafts show up in `astro dev` so they can be previewed, but never in a build.
function isVisible(post: Post): boolean {
  return import.meta.env.DEV || !post.data.isDraft;
}

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', isVisible);
  return posts.sort((first, second) => second.data.publishedAt.valueOf() - first.data.publishedAt.valueOf());
}

export function buildPostPath(post: Post): string {
  return `/writing/${post.id}/`;
}

export function estimateReadingMinutes(post: Post): number {
  const wordCount = (post.body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
