import Link from 'next/link';
import type { Metadata } from 'next';
import { SectionBackdrop } from '@/components/section-backdrop';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { getCategoryBySlug, serviceCategories } from '@/lib/services-data';
import { TileIcon } from '@/components/tile-icon';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/fade-in';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { LandingPage } from '@/components/landing-page';
import { landingPages } from '@/lib/landing-data';

const catColors: Record<string, string> = {
  'digital-marketing':    '#2B80F0',
  'creative-media':       '#2B80F0',
  'ai-automation':        '#2B80F0',
  'software-development': '#2B80F0',
};

export const dynamic = 'force-static';
export const revalidate = 86400;

export async function generateStaticParams() {
  return serviceCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const data = getCategoryBySlug(category);
  if (!data) return {};

  const landing = landingPages[`/services/${category}`];
  if (landing) return buildMetadata({ path: landing.path, title: landing.metaTitle, description: landing.metaDescription });

  return buildMetadata({
    path: `/services/${category}`,
    title: `${data.name} Services`,
    description: [data.description, `${data.name} services from MetLink in Indore.`, data.tagline],
  });
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const data = getCategoryBySlug(category);
  if (!data) notFound();

  const landing = landingPages[`/services/${category}`];
  if (landing) {
    return (
      <LandingPage content={landing}>
        <section className="py-14 sm:py-20 relative overflow-hidden isolate" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <SectionBackdrop behind />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8" style={{ color: '#FFFFFF' }}>All {data.name.toLowerCase()} services</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.services.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/services/${data.slug}/${svc.slug}`} className="block h-full p-5 rounded-2xl hover:border-[#2B80F0]"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <TileIcon slug={svc.slug} className="w-6 h-6 mb-3 text-white/80" strokeWidth={1.3} />
                    <h3 className="text-base font-bold mb-1.5" style={{ color: '#FFFFFF' }}>{svc.name}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{svc.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </LandingPage>
    );
  }

  const accent = catColors[data.slug] || '#2B80F0';

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: data.name, path: `/services/${data.slug}` },
  ];

  return (
    <div className="w-full overflow-x-hidden" style={{ background: '#07111F' }}>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* Hero */}
      <section className="relative py-20 sm:py-28 overflow-hidden"
        style={{ background: '#07111F' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(ellipse, ${accent}12 0%, transparent 70%)`, filter: 'blur(80px)' }} />

        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Breadcrumbs items={crumbs} accent={accent} center />

          <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-lg"
            style={{ background: `${accent}12`, border: `1px solid ${accent}30` }}>
            <TileIcon slug={data.slug} className="w-9 h-9 text-white/90" strokeWidth={1.3} />
          </div>

          <h1 className=" mb-6 leading-tight" style={{ color: '#FFFFFF' }}>
            {data.name}
          </h1>
          <p className="text-base sm:text-xl max-w-3xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>{data.description}</p>
        </FadeIn>
      </section>

      {/* Services List */}
      <section className="py-20 relative overflow-hidden isolate" style={{ background: '#0B1628', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <StaggerChildren className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {data.services.map((svc) => (
            <StaggerItem key={svc.slug}>
            <div
              className="group flex flex-col md:flex-row gap-8 lg:gap-12 p-8 lg:p-10 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>

              {/* Left info */}
              <div className="md:w-1/3 flex-shrink-0">
                <TileIcon slug={svc.slug} className="w-9 h-9 mb-4 text-white/90" strokeWidth={1.3} />
                <h2 className="text-2xl  mb-2" style={{ color: '#FFFFFF' }}>{svc.name}</h2>
                <p className="text-sm font-medium mb-4" style={{ color: accent }}>{svc.tagline}</p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>{svc.description}</p>
                <Link href={`/services/${data.slug}/${svc.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:brightness-95"
                  style={{ background: `${accent}12`, border: `1px solid ${accent}30`, color: accent }}>
                  {svc.name} details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="hidden md:block w-px" style={{ background: 'rgba(255,255,255,0.12)' }} />

              {/* Right features */}
              <div className="md:w-2/3 grid sm:grid-cols-2 gap-x-8 gap-y-4 content-start">
                {svc.features.map((feat) => (
                  <div key={feat} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accent }} />
                    <span className="text-sm" style={{ color: '#FFFFFF' }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(43,128,240,0.12), transparent 65%)' }} />
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: accent }}>Let&apos;s Get Started</p>
          <h2 className=" mb-6" style={{ color: '#FFFFFF' }}>
            Need expert help with {data.name.toLowerCase()}?
          </h2>
          <p className="mb-10 text-lg" style={{ color: 'rgba(255,255,255,0.6)' }}>Our team of specialists is ready to help you achieve your goals.</p>
          <Link href="https://www.metlinkai.com/contact"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full font-bold text-sm text-white transition-all hover:brightness-95 active:scale-95"
            style={{ background: '#2B80F0', boxShadow: '0 4px 20px rgba(43,128,240,0.3)' }}>
            Discuss Your Project <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
