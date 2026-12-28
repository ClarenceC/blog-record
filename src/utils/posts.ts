import type { CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export function sortPostsByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

export function isRecentPost(post: BlogPost): boolean {
  return post.data.pubDate.getUTCFullYear() >= 2025;
}

export function groupPostsByYear(posts: BlogPost[]): { year: number; posts: BlogPost[] }[] {
  const groups = new Map<number, BlogPost[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear();
    const list = groups.get(year) ?? [];
    list.push(post);
    groups.set(year, list);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, grouped]) => ({ year, posts: grouped }));
}

export function relatedPosts(
  current: BlogPost,
  allPosts: BlogPost[],
  limit = 3,
): BlogPost[] {
  const tags = new Set(current.data.tags);
  const scored = sortPostsByDate(allPosts)
    .filter((post) => post.id !== current.id)
    .map((post) => ({
      post,
      score: post.data.tags.filter((tag) => tags.has(tag)).length,
    }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime(),
    )
    .map((item) => item.post);

  if (scored.length >= limit) return scored.slice(0, limit);

  const extras = sortPostsByDate(allPosts).filter(
    (post) =>
      post.id !== current.id && !scored.some((related) => related.id === post.id),
  );
  return [...scored, ...extras].slice(0, limit);
}
