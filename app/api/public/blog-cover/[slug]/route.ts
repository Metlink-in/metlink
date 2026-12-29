import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { BlogPostModel } from '@/lib/models/BlogPost';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectDB();
  const post = (await BlogPostModel.findOne({ slug, published: true }).select('coverImage').lean()) as { coverImage?: string } | null;
  const parts = post?.coverImage?.match(/^data:(image\/[a-z+.-]+);base64,(.+)$/);
  if (!parts) return new NextResponse('Not found', { status: 404 });

  return new NextResponse(new Uint8Array(Buffer.from(parts[2], 'base64')), {
    headers: {
      'Content-Type': parts[1],
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
    },
  });
}
