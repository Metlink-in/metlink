import Link from 'next/link';
import type { Metadata } from 'next';
import { SectionBackdrop } from '@/components/section-backdrop';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { getAllAutomationTopicSlugs, getAutomationTopic, getAutomationIndustry, automationIndustries } from '@/lib/automation-data';
import { TileIcon } from '@/components/tile-icon';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/fade-in';
import { FaqAccordion } from '@/components/faq-accordion';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema, faqSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';
import { Breadcrumbs } from '@/components/breadcrumbs';

const PROCESS = [
  { step: '01', title: 'Discovery & Strategy', desc: 'We learn your goals and constraints, then define clear success metrics before any build begins.' },
  { step: '02', title: 'Design & Build', desc: 'Our specialists design and develop the solution in tight, transparent iterations.' },
  { step: '03', title: 'Test & Launch', desc: 'We rigorously test, refine, and ship, in stages you can check.' },
  { step: '04', title: 'Optimize & Scale', desc: 'Post-launch we measure, optimize, and scale so results compound over time.' },
];

const accent = '#2B80F0';

// Some automations exist in more than one industry; their titles name the industry.
const allNames = automationIndustries.flatMap((i) => i.topics.map((t) => t.name));
const isSharedName = (name: string) => allNames.indexOf(name) !== allNames.lastIndexOf(name);

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return getAllAutomationTopicSlugs();
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string; topic: string }> }): Promise<Metadata> {
  const { industry, topic } = await params;
  const tpData = getAutomationTopic(industry, topic);
  const indData = getAutomationIndustry(industry);
  if (!tpData || !indData) return {};

  return buildMetadata({
    path: `/automation/${industry}/${topic}`,
    title: isSharedName(tpData.name) ? `${tpData.name}: ${indData.name}` : tpData.name,
    description: [tpData.description, `${tpData.name} for ${indData.name} businesses, from MetLink.`],
  });
}

export default async function AutomationTopicPage({ params }: { params: Promise<{ industry: string; topic: string }> }) {
  const { industry, topic } = await params;
  const tpData = getAutomationTopic(industry, topic);
  const indData = getAutomationIndustry(industry);
  if (!tpData || !indData) notFound();

  const faqItems = [
    { q: `How does ${tpData.name} apply to ${indData.name.toLowerCase()}?`, a: `We tailor every solution to ${indData.name.toLowerCase()}-specific workflows and data so it fits how your business actually operates.` },
    { q: 'How long does implementation take?', a: 'It depends on the scope. We give you the timeline in writing with the quote, before work starts.' },
    { q: 'What does it cost?', a: 'Price depends on what you need, the number of users and the tools to connect. Share your requirement and we will send a written quote.' },
    { q: 'How do we get started?', a: 'Send the form, call or WhatsApp us. We will ask a few questions and suggest the next step.' },
  ];

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Business Automation', path: '/services/automation-first' },
    { name: indData.name, path: `/automation/${indData.slug}` },
    { name: tpData.name, path: `/automation/${indData.slug}/${tpData.slug}` },
  ];

  return (
    <div className="w-full overflow-x-hidden" style={{ background: '#07111F' }}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(faqItems)} />
      <section className="relative py-20 sm:py-28 overflow-hidden" style={{ background: '#07111F' }}>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${accent}08 0%, transparent 70%)`, filter: 'blur(80px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Breadcrumbs items={crumbs} accent={accent} />
          <div className="max-w-4xl">
            <TileIcon slug={tpData.slug} className="w-11 h-11 mb-6 text-white/90" strokeWidth={1.3} />
            <p className="text-sm font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>{tpData.tagline}</p>
            <h1 className=" mb-6 leading-tight" style={{ color: '#FFFFFF' }}>{tpData.name}</h1>
            <p className="text-xl leading-relaxed mb-10 max-w-2xl" style={{ color: 'rgba(255,255,255,0.6)' }}>{tpData.description}</p>
            <Link href="https://www.metlinkai.com/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm text-white transition-all hover:brightness-95 active:scale-95"
              style={{ background: '#2B80F0', boxShadow: '0 4px 20px rgba(43,128,240,0.3)' }}>
              Work With Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What it does + Business impact */}
      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#0B1628', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>What It Does</p>
              <h2 className=" mb-6" style={{ color: '#FFFFFF' }}>How {tpData.name} helps your {indData.name.toLowerCase()} business</h2>
              <p className="leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{tpData.description}</p>
            </div>
            <div className="relative p-8 rounded-3xl overflow-hidden"
              style={{ background: `linear-gradient(160deg, ${accent}1A, rgba(255,255,255,0.04))`, border: `1px solid ${accent}30` }}>
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: `radial-gradient(circle, ${accent}33, transparent 70%)`, filter: 'blur(30px)' }} />
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4 relative" style={{ color: accent }}>The goal</p>
              <div className="flex items-start gap-3 relative">
                <CheckCircle className="w-7 h-7 shrink-0 mt-0.5" style={{ color: accent }} />
                <p className="text-2xl font-bold leading-snug" style={{ color: '#FFFFFF', letterSpacing: '-0.02em' }}>{tpData.impact}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>How We Work</p>
            <h2 style={{ color: '#FFFFFF' }}>A clear path from idea to {tpData.name}</h2>
          </FadeIn>
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROCESS.map((p) => (
              <StaggerItem key={p.step}>
                <div className="h-full p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <span className="text-2xl font-black" style={{ color: `${accent}80` }}>{p.step}</span>
                  <h3 className="text-base font-bold mt-3 mb-2" style={{ color: '#FFFFFF' }}>{p.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>{p.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#0B1628', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>FAQ</p>
            <h2 style={{ color: '#FFFFFF' }}>Common questions about {tpData.name}</h2>
          </FadeIn>
          <FaqAccordion accent={accent} items={faqItems} />
        </div>
      </section>

      {/* Related */}
      {indData.topics.filter(x => x.slug !== tpData.slug).length > 0 && (
        <section className="py-16 sm:py-20 relative overflow-hidden isolate" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <SectionBackdrop behind />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>Explore More</p>
              <h2 style={{ color: '#FFFFFF' }}>More for {indData.name}</h2>
            </FadeIn>
            <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {indData.topics.filter(x => x.slug !== tpData.slug).slice(0, 6).map((x) => (
                <StaggerItem key={x.slug}>
                  <Link href={`/automation/${indData.slug}/${x.slug}`}
                    className="group flex items-start gap-4 h-full p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <TileIcon slug={x.slug} className="w-6 h-6 shrink-0 text-white/80 mt-0.5" strokeWidth={1.3} />
                    <div>
                      <h3 className="text-sm font-bold mb-1 group-hover:text-[#5FA8FF] transition-colors" style={{ color: '#FFFFFF' }}>{x.name}</h3>
                      <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{x.impact}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#0B1628', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(43,128,240,0.12), transparent 65%)' }} />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className=" mb-6" style={{ color: '#FFFFFF' }}>Ready to get started with {tpData.name}?</h2>
          <p className="mb-10 text-lg" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Book a free strategy session with our experts. No commitments, just clear actionable guidance.
          </p>
          <Link href="https://www.metlinkai.com/contact"
            className="inline-flex items-center gap-2 px-9 py-4 rounded-full font-bold text-sm text-white transition-all hover:brightness-95 active:scale-95"
            style={{ background: '#2B80F0', boxShadow: '0 4px 20px rgba(43,128,240,0.3)' }}>
            Book Strategy Call <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
