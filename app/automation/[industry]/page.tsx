import Link from 'next/link';
import type { Metadata } from 'next';
import { SectionBackdrop } from '@/components/section-backdrop';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { getAutomationIndustry, automationIndustries } from '@/lib/automation-data';
import { TileIcon } from '@/components/tile-icon';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/fade-in';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FaqAccordion } from '@/components/faq-accordion';
import { EnquiryForm } from '@/components/enquiry-form';
import { faqSchema } from '@/lib/schema';
import { automationHubs } from '@/lib/automation-hubs';

const accent = '#2B80F0';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return automationIndustries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry } = await params;
  const data = getAutomationIndustry(industry);
  if (!data) return {};

  return buildMetadata({
    path: `/automation/${industry}`,
    title: `${data.name} Automation`,
    description: [data.description, 'From MetLink in Indore.'],
  });
}

export default async function AutomationIndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const data = getAutomationIndustry(industry);
  const hub = automationHubs[industry];
  if (!data || !hub) notFound();

  const card = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' };
  const soft = { color: 'rgba(255,255,255,0.65)' };
  const band = { borderTop: '1px solid rgba(255,255,255,0.06)' };

  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Business Automation', path: '/services/automation-first' },
    { name: data.name, path: `/automation/${data.slug}` },
  ];

  return (
    <div className="w-full overflow-x-hidden" style={{ background: '#07111F' }}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(hub.faqs)} />
      <section className="relative py-20 sm:py-28 overflow-hidden" style={{ background: '#07111F' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(ellipse, ${accent}12 0%, transparent 70%)`, filter: 'blur(80px)' }} />
        <FadeIn className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Breadcrumbs items={crumbs} accent={accent} center />
          <div className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-lg text-4xl"
            style={{ background: `${accent}12`, border: `1px solid ${accent}30` }}>
            {data.icon}
          </div>
          <h1 className="mb-6" style={{ color: '#FFFFFF', fontSize: 'clamp(2rem,4.6vw,3.5rem)', lineHeight: 1.14, textWrap: 'balance' }}>{hub.h1}</h1>
          <p className="text-base sm:text-xl max-w-3xl mx-auto" style={soft}>{hub.intro}</p>
        </FadeIn>
      </section>

      <section className="py-14 sm:py-20" style={{ background: '#0B1628', ...band }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8" style={{ color: '#FFFFFF' }}>Problems worth fixing first</h2>
          <ul className="grid sm:grid-cols-2 gap-4 mb-14">
            {hub.problems.map((p) => (
              <li key={p} className="flex gap-3 p-5 rounded-2xl text-sm" style={card}>
                <CheckCircle className="w-5 h-5 shrink-0" style={{ color: accent }} />
                <span style={{ color: '#FFFFFF' }}>{p}</span>
              </li>
            ))}
          </ul>
          <h2 className="mb-8" style={{ color: '#FFFFFF' }}>Where to start</h2>
          <ul className="grid md:grid-cols-3 gap-4 mb-14">
            {hub.startWith.map((s) => {
              const topic = data.topics.find((t) => t.slug === s.slug);
              return topic ? (
                <li key={s.slug} className="p-6 rounded-2xl" style={card}>
                  <h3 className="text-base font-bold mb-2">
                    <Link href={`/automation/${data.slug}/${topic.slug}`} className="underline underline-offset-4" style={{ color: '#FFFFFF' }}>{topic.name}</Link>
                  </h3>
                  <p className="text-sm leading-relaxed" style={soft}>{s.why}</p>
                </li>
              ) : null;
            })}
          </ul>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="mb-4" style={{ color: '#FFFFFF' }}>What we need from you</h2>
              <p className="leading-relaxed" style={soft}>{hub.needs}</p>
            </div>
            <div>
              <h2 className="mb-4" style={{ color: '#FFFFFF' }}>What to be careful about</h2>
              <p className="leading-relaxed" style={soft}>{hub.care}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden isolate" style={{ background: '#07111F', ...band }}>
        <SectionBackdrop behind />
        <h2 className="text-center px-4 mb-10" style={{ color: '#FFFFFF' }}>All {data.name} automation ideas</h2>
        <StaggerChildren className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {data.topics.map((tp) => (
            <StaggerItem key={tp.slug}>
              <div className="group flex flex-col md:flex-row gap-8 lg:gap-12 p-8 lg:p-10 rounded-3xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="md:w-3/5 flex-shrink-0">
                  <TileIcon slug={tp.slug} className="w-9 h-9 mb-4 text-white/90" strokeWidth={1.3} />
                  <h3 className="text-2xl mb-3" style={{ color: '#FFFFFF' }}>{tp.name}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>{tp.description}</p>
                  <Link href={`/automation/${data.slug}/${tp.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:brightness-95"
                    style={{ background: `${accent}12`, border: `1px solid ${accent}30`, color: accent }}>
                    How {tp.name} works <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="hidden md:block w-px" style={{ background: 'rgba(255,255,255,0.12)' }} />
                <div className="md:w-2/5 flex flex-col justify-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3" style={{ color: accent }}>The goal</p>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 mt-0.5 flex-shrink-0" style={{ color: accent }} />
                    <span className="text-lg font-bold leading-snug" style={{ color: '#FFFFFF' }}>{tp.impact}</span>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </section>

      <section className="py-16 sm:py-20" style={{ background: '#0B1628', ...band }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="mb-8" style={{ color: '#FFFFFF' }}>Common questions</h2>
          <FaqAccordion items={hub.faqs} />
          <h2 className="mt-14 mb-6" style={{ color: '#FFFFFF' }}>Related services</h2>
          <ul className="flex flex-wrap gap-3">
            {hub.services.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="btn-outline inline-flex items-center gap-2">{r.label} <ArrowRight className="w-3.5 h-3.5" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden isolate" style={{ background: '#07111F', ...band }}>
        <SectionBackdrop behind />
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="mb-3 text-center" style={{ color: '#FFFFFF' }}>Tell us one manual task</h2>
          <p className="mb-8 text-center" style={soft}>We will look at how it is done today and tell you if automating it is worth it.</p>
          <EnquiryForm service={`${data.name} Automation`} whatsappText={`Hi MetLink, I'd like to discuss automation for my ${data.name} business.`} />
        </div>
      </section>
    </div>
  );
}
