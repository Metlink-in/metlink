import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { SectionBackdrop } from '@/components/section-backdrop';
import { notFound } from 'next/navigation';
import { Clock, ArrowRight } from 'lucide-react';
import { getPostBySlug, blogPosts } from '@/lib/blog-data';
import { getBlogCards } from '@/lib/blog-server';
import { buildMetadata } from '@/lib/seo';
import { blogSeo, relatedServices } from '@/lib/blog-seo';
import { breadcrumbSchema, articleSchema } from '@/lib/schema';
import { parseLooseDate } from '@/lib/sitemap-utils';
import { JsonLd } from '@/components/json-ld';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { TableOfContents, type TocHeading } from '@/components/table-of-contents';
import { connectDB } from '@/lib/mongodb';
import { BlogPostModel } from '@/lib/models/BlogPost';

// Posts are published live from the admin panel (MongoDB), and
// generateStaticParams() below has no static catalogue to pre-render from —
// forcing dynamic rendering avoids Next trying (and failing) to statically
// optimize a route whose data always comes from a no-store fetch at request time.
export const dynamic = 'force-dynamic';

// **bold** and [link text](/path or https://…) inside article paragraphs.
function inline(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)"]+|\/[^\s)"]*)\)/g, '<a href="$2" style="color:#5FA8FF;text-decoration:underline">$1</a>')
    .replace(/\*\*(.+?)\*\*/g, '<strong style="color:#FFFFFF;font-weight:700">$1</strong>');
}

function slugifyHeading(text: string): string {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

async function resolvePost(slug: string) {
  let post: ReturnType<typeof getPostBySlug> = undefined;
  try {
    await connectDB();
    const doc = await BlogPostModel.findOne({ slug, published: true }).lean();
    if (doc) post = JSON.parse(JSON.stringify(doc));
  } catch { /* ignore — fall through to the static fallback below */ }
  if (!post) post = getPostBySlug(slug);
  return post;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await resolvePost(slug);
  if (!post) return {};
  const seo = blogSeo[slug];

  return buildMetadata({
    path: `/blog/${slug}`,
    title: seo?.title ?? post.title,
    description: seo?.description ?? [post.excerpt, `Read “${post.title}” on the MetLink blog.`],
    ogType: 'article',
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Try CMS first, then fall back to static data
  const post = await resolvePost(slug);
  if (!post) notFound();

  // Published articles, same category first.
  const others = (await getBlogCards()).filter((p) => p.slug !== slug);
  const relatedPosts = [...others.filter((p) => p.category === post.category), ...others.filter((p) => p.category !== post.category)].slice(0, 2);
  const services = relatedServices(slug);
  // A cover uploaded as base64 is served from a URL instead of being inlined.
  const coverImage = post.coverImage?.startsWith('data:') ? `/api/public/blog-cover/${slug}` : post.coverImage;

  // A list written straight after a sentence, with no blank line, is still a list.
  const paragraphs = post.content.split('\n\n').flatMap((block: string) => {
    const lines = block.split('\n');
    const first = lines.findIndex((l) => l.startsWith('- '));
    return first > 0 ? [lines.slice(0, first).join('\n'), lines.slice(first).join('\n')] : [block];
  });
  const publishedDate = parseLooseDate(post.date);

  // Build heading IDs once so the TOC links and the rendered <h2>/<h3> anchors always match.
  const headingIds = new Map<number, string>();
  const seenSlugs = new Map<string, number>();
  const tocHeadings: TocHeading[] = [];
  paragraphs.forEach((block, i) => {
    const level = block.startsWith('## ') ? 2 : block.startsWith('### ') ? 3 : null;
    if (!level) return;
    const text = block.replace(/^#{2,3} /, '');
    let id = slugifyHeading(text);
    const count = seenSlugs.get(id) ?? 0;
    seenSlugs.set(id, count + 1);
    if (count > 0) id = `${id}-${count + 1}`;
    headingIds.set(i, id);
    tocHeadings.push({ id, text, level: level as 2 | 3 });
  });

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${slug}` },
  ];

  return (
    <div className="w-full overflow-x-hidden" style={{ background: '#07111F' }}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={articleSchema({
        title: post.title,
        description: post.excerpt,
        path: `/blog/${slug}`,
        datePublished: publishedDate?.toISOString(),
        authorName: post.author,
        image: coverImage,
      })} />

      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden"
        style={{ background: '#07111F' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute inset-0 bg-gradient-to-br ${post.gradientFrom} ${post.gradientTo} opacity-[0.06]`} />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={crumbs} />

          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold"
              style={{ background: 'rgba(43,128,240,0.15)', border: '1px solid rgba(43,128,240,0.2)', color: '#2B80F0' }}>
              {post.category}
            </span>
            <span className="text-sm flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>{post.date}</span>
          </div>

          <h1 className=" mb-6 leading-tight" style={{ color: '#FFFFFF' }}>{post.title}</h1>
          <p className="text-xl leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>{post.excerpt}</p>

          <div className="inline-flex items-center gap-4 p-5 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg shrink-0"
              style={{ background: 'rgba(43,128,240,0.15)', border: '1px solid rgba(43,128,240,0.2)', color: '#5FA8FF' }}>
              {post.author.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold mb-0.5" style={{ color: '#FFFFFF' }}>{post.author}</p>
              <p className="text-xs uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.4)' }}>{post.authorRole} · MetLink</p>
            </div>
          </div>

          {coverImage && (
            <div className="relative mt-10 rounded-3xl overflow-hidden" style={{ aspectRatio: '16 / 9', border: '1px solid rgba(255,255,255,0.07)' }}>
              <Image
                src={coverImage}
                alt={`Cover image for the article "${post.title}"`}
                fill
                priority
                sizes="(min-width: 1024px) 896px, 100vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          )}
        </div>
      </section>

      {/* Article */}
      <article className="py-16" style={{ background: '#0B1628', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <TableOfContents headings={tocHeadings} />
          <div className="prose prose-lg max-w-none">
            {paragraphs.map((block, i) => {
              if (block.startsWith('## ')) {
                return (
                  <h2 key={i} id={headingIds.get(i)} className="text-3xl  mt-12 mb-5 leading-tight scroll-mt-24" style={{ color: '#FFFFFF' }}>
                    {block.replace('## ', '')}
                  </h2>
                );
              }
              if (block.startsWith('### ')) {
                return (
                  <h3 key={i} id={headingIds.get(i)} className="text-xl font-bold mt-8 mb-4 scroll-mt-24" style={{ color: '#FFFFFF' }}>
                    {block.replace('### ', '')}
                  </h3>
                );
              }
              if (block.startsWith('- ')) {
                const items = block.split('\n').filter((l) => l.startsWith('- '));
                return (
                  <ul key={i} className="space-y-3 my-6 pl-2">
                    {items.map((item, j) => (
                      <li key={j} className="flex items-start gap-3 leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#2B80F0' }} />
                        <span dangerouslySetInnerHTML={{ __html: inline(item.replace('- ', '')) }} />
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.trim()) {
                return (
                  <p key={i} className="leading-relaxed my-6 text-lg" style={{ color: 'rgba(255,255,255,0.6)' }}
                    dangerouslySetInnerHTML={{ __html: inline(block) }} />
                );
              }
              return null;
            })}
          </div>

          {/* Services that match this article */}
          <div className="mt-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Related services</p>
            <ul className="flex flex-wrap gap-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="btn-outline inline-flex items-center gap-2">{s.label} <ArrowRight className="w-3.5 h-3.5" /></Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="mt-16 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: 'rgba(255,255,255,0.4)' }}>Tags</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="px-4 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author bio */}
          <div className="mt-12 p-8 rounded-3xl flex gap-6 items-start"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl flex-shrink-0"
              style={{ background: 'rgba(43,128,240,0.15)', border: '1px solid rgba(43,128,240,0.2)', color: '#5FA8FF' }}>
              {post.author.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div>
              <p className="font-black text-xl mb-1" style={{ color: '#FFFFFF' }}>{post.author}</p>
              <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: '#2B80F0' }}>{post.authorRole} at MetLink</p>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Writes about {post.category.toLowerCase()} at MetLink.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className=" mb-10 text-center" style={{ color: '#FFFFFF' }}>Continue Reading: More {post.category}</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {relatedPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}
                  className="group rounded-2xl overflow-hidden flex transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="w-1.5 flex-shrink-0" style={{ background: '#2B80F0' }} />
                  <div className="p-6 flex-1">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: '#2B80F0' }}>{p.category}</span>
                    <h3 className="font-bold mt-2 mb-3 leading-snug group-hover:text-[#2B80F0] transition-colors line-clamp-2" style={{ color: '#FFFFFF' }}>
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4 line-clamp-2" style={{ color: 'rgba(255,255,255,0.6)' }}>{p.excerpt}</p>
                    <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.4)' }}>{p.readTime} · {p.date}</span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/blog"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm transition-all hover:brightness-95"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)' }}>
                View All Articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
