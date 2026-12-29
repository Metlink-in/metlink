/** The fields the blog list needs. Article bodies are left out to keep pages small. */
export interface BlogCard {
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  gradientFrom: string;
  gradientTo: string;
  coverImage?: string;
}

export function toBlogCards(posts: Partial<BlogCard>[]): BlogCard[] {
  return posts.map((p) => ({
    slug: p.slug ?? '',
    title: p.title ?? '',
    excerpt: p.excerpt ?? '',
    author: p.author ?? 'MetLink',
    authorRole: p.authorRole ?? '',
    date: p.date ?? '',
    readTime: p.readTime ?? '',
    category: p.category ?? '',
    tags: [...(p.tags ?? [])],
    gradientFrom: p.gradientFrom ?? 'from-blue-600',
    gradientTo: p.gradientTo ?? 'to-slate-900',
    // A cover uploaded as base64 is served from a URL instead of being inlined.
    coverImage: p.coverImage?.startsWith('data:') ? `/api/public/blog-cover/${p.slug}` : p.coverImage,
  }));
}
