import Link from 'next/link';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { SectionBackdrop } from '@/components/section-backdrop';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { FaqAccordion } from '@/components/faq-accordion';
import { EnquiryForm } from '@/components/enquiry-form';
import { JsonLd } from '@/components/json-ld';
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/schema';
import { getBlogCards } from '@/lib/blog-server';
import { SITE_PHONE, SITE_PHONE_HREF, whatsappHref } from '@/lib/site-config';
import type { LandingContent } from '@/lib/landing-data';

const accent = '#2B80F0';
const card = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' };
const muted = { color: 'rgba(255,255,255,0.65)' };

function Section({ title, alt, children, narrow }: { title: string; alt?: boolean; children: React.ReactNode; narrow?: boolean }) {
  return (
    <section className="py-14 sm:py-20 relative overflow-hidden isolate"
      style={{ background: alt ? '#0B1628' : '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <SectionBackdrop behind />
      <div className={`${narrow ? 'max-w-3xl' : 'max-w-6xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        <h2 className="mb-8" style={{ color: '#FFFFFF' }}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** Shared layout for the main service pages. All text comes from lib/landing-data.ts. */
export async function LandingPage({ content, children }: { content: LandingContent; children?: React.ReactNode }) {
  const posts = content.articles.length ? await getBlogCards() : [];
  const articles = content.articles
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="w-full overflow-x-hidden" style={{ background: '#07111F' }}>
      <JsonLd data={breadcrumbSchema(content.crumbs)} />
      <JsonLd data={serviceSchema({
        name: content.serviceName,
        description: content.metaDescription,
        path: content.path,
        categoryName: content.category,
      })} />
      <JsonLd data={faqSchema(content.faqs)} />

      <section className="relative pt-32 pb-14 sm:pb-20 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={content.crumbs} />
          <h1 className="mb-6" style={{ color: '#FFFFFF', fontSize: 'clamp(2rem,4.6vw,3.5rem)', lineHeight: 1.14, textWrap: 'balance' }}>{content.h1}</h1>
          <p className="text-lg leading-relaxed mb-8 max-w-2xl" style={muted}>{content.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#enquire" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white" style={{ background: accent }}>
              Get a written quote <ArrowRight className="w-4 h-4" />
            </a>
            <a href={whatsappHref(content.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center">WhatsApp us</a>
            <a href={SITE_PHONE_HREF} className="btn-outline inline-flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {SITE_PHONE}</a>
          </div>
        </div>
      </section>

      <Section title={content.featuresTitle} alt>
        <ul className="grid sm:grid-cols-2 gap-4">
          {content.features.map((f) => (
            <li key={f.title} className="flex gap-3 p-5 rounded-2xl" style={card}>
              <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: accent }} />
              <div>
                <h3 className="text-base font-bold mb-1.5" style={{ color: '#FFFFFF' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={muted}>{f.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={content.situationsTitle}>
        <div className="grid md:grid-cols-3 gap-4">
          {content.situations.map((s) => (
            <div key={s.title} className="p-6 rounded-2xl" style={card}>
              <h3 className="text-base font-bold mb-2" style={{ color: '#FFFFFF' }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={muted}>{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {content.sections.map((s, i) => (
        <Section key={s.title} title={s.title} alt={i % 2 === 0} narrow>
          <div className="space-y-4 leading-relaxed" style={muted}>
            {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {s.bullets && (
              <ul className="list-disc pl-5 space-y-2">
                {s.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </div>
        </Section>
      ))}

      <Section title={content.stepsTitle}>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {content.steps.map((step, i) => (
            <li key={step.title} className="p-6 rounded-2xl" style={card}>
              <span className="text-2xl font-black" style={{ color: `${accent}AA` }}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-base font-bold mt-3 mb-2" style={{ color: '#FFFFFF' }}>{step.title}</h3>
              <p className="text-sm leading-relaxed" style={muted}>{step.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={content.toolsTitle} alt>
        <ul className="flex flex-wrap gap-2">
          {content.tools.map((t) => (
            <li key={t} className="px-4 py-2 rounded-xl text-sm" style={{ ...card, color: '#FFFFFF' }}>{t}</li>
          ))}
        </ul>
      </Section>

      {children}

      <Section title="Common questions" narrow>
        <FaqAccordion items={content.faqs} />
      </Section>

      <Section title="Related services and guides" alt>
        <ul className="flex flex-wrap gap-3 mb-8">
          {content.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="btn-outline inline-flex items-center gap-2">{r.label} <ArrowRight className="w-3.5 h-3.5" /></Link>
            </li>
          ))}
        </ul>
        {articles.length > 0 && (
          <ul className="grid md:grid-cols-3 gap-4">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="block h-full p-5 rounded-2xl hover:border-[#2B80F0]" style={card}>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>{a.category}</span>
                  <span className="block mt-2 font-semibold leading-snug" style={{ color: '#FFFFFF' }}>{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <section id="enquire" className="py-16 sm:py-24 relative overflow-hidden isolate scroll-mt-24" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="mb-3 text-center" style={{ color: '#FFFFFF' }}>{content.formTitle}</h2>
          <p className="text-center mb-8" style={muted}>Tell us what you need. We will ask a few questions and send a written quote.</p>
          <EnquiryForm service={content.serviceName} whatsappText={content.whatsappText} />
        </div>
      </section>
    </div>
  );
}
