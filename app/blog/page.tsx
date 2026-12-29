import BlogClient from './blog-client';
import { getBlogCards } from '@/lib/blog-server';
import { getSection } from '@/lib/get-section';

// The article list is rendered on the server so the links are in the HTML.
export const revalidate = 3600;

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    getBlogCards(),
    getSection<string[]>('blog-categories'),
  ]);

  return <BlogClient initialPosts={posts} initialCategories={categories ?? []} />;
}
