import { cache } from 'react';
import { connectDB } from './mongodb';
import { BlogPostModel } from './models/BlogPost';
import { toBlogCards, type BlogCard } from './blog-cards';

export const getBlogCards = cache(async function getBlogCards(): Promise<BlogCard[]> {
  try {
    await connectDB();
    const posts = await BlogPostModel.find({ published: true })
      .select('-content')
      .sort({ createdAt: -1 })
      .lean();
    return toBlogCards(posts as unknown as BlogCard[]);
  } catch {
    return [];
  }
});
