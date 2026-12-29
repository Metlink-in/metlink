import Link from 'next/link';
import { ArrowRight, CheckCircle, Phone, CalendarDays, FileText, Wrench, Rocket } from 'lucide-react';
import { SectionBackdrop } from '@/components/section-backdrop';
import { SectionHeader, accentLastWord } from '@/components/section-header';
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

const stepIcons = [CalendarDays, FileText, Wrench, Rocket];

function Section({ label, title, alt, children, narrow }: { label: string; title: string; alt?: boolean; children: React.ReactNode; narrow?: boolean }) {
  return (
    <section className="py-12 sm:py-20 relative overflow-hidden isolate"
      style={{ background: alt ? '#091421' : '#07111F', borderTop: '1px solid rgba(255,255,255,0.022)' }}>
      <SectionBackdrop behind />
      <div className={`${narrow ? 'max-w-4xl' : 'max-w-6xl'} mx-auto px-4 sm:px-6 lg:px-8`}>
        <SectionHeader label={label} segments={accentLastWord(title)} />
        {children}
      </div>
    </section>
  );
}

/** Shared layout for the main service pages. All text comes from lib/landing-data.ts. */
export async function LandingPage({ content, children, childrenFirst }: {
  content: LandingContent;
  children?: React.ReactNode;
  /** Show the page's own blocks right after the hero instead of near the questions. */
  childrenFirst?: boolean;
}) {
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

      <section className="relative pt-32 pb-12 sm:pb-16 overflow-hidden text-center">
        <div aria-hidden className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[440px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(43,128,240,0.20) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div aria-hidden className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.45 }} />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={content.crumbs} center />
          <p className="inline-flex items-center gap-2.5 mb-5 px-4 py-1.5 rounded-full text-xs sm:text-[13px]" style={{ background: 'rgba(43,128,240,0.10)', border: '1px solid rgba(95,168,255,0.30)', color: 'rgba(255,255,255,0.85)' }}>
            <span aria-hidden className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: '#5FA8FF', boxShadow: '0 0 10px #5FA8FF' }} />
            {content.category}
          </p>
          <h1 className="mb-5 mx-auto max-w-4xl" style={{ color: 'rgba(255,255,255,0.95)', fontWeight: 200, fontSize: 'clamp(2rem,4.4vw,3.5rem)', lineHeight: 1.14, textWrap: 'balance' }}>{content.h1}</h1>
          <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-light" style={muted}>{content.intro}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#enquire" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #2B80F0, #1A6BD6)', color: '#FFFFFF', boxShadow: '0 10px 30px rgba(43,128,240,0.35)' }}>
              Get a written quote <ArrowRight className="w-4 h-4" />
            </a>
            <a href={whatsappHref(content.whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center">WhatsApp us</a>
            <a href={SITE_PHONE_HREF} className="btn-outline inline-flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {SITE_PHONE}</a>
          </div>
        </div>
      </section>

      {childrenFirst && children}

      <Section label="What You Get" title={content.featuresTitle} alt>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden border-t border-l border-white/[0.08]">
          {content.features.map((f) => (
            <li key={f.title} className="p-5 sm:p-7 hover:bg-[rgba(43,128,240,0.07)]" style={{ borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(43,128,240,0.10)', border: '1px solid rgba(43,128,240,0.40)' }}>
                <CheckCircle className="w-5 h-5" style={{ color: '#5FA8FF' }} />
              </span>
              <h3 className="text-base font-semibold mb-2" style={{ color: '#FFFFFF' }}>{f.title}</h3>
              <p className="text-sm leading-relaxed font-light" style={muted}>{f.desc}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="When It Helps" title={content.situationsTitle}>
        <div className="grid md:grid-cols-3 gap-4">
          {content.situations.map((s) => (
            <div key={s.title} className="p-6 rounded-2xl" style={card}>
              <h3 className="text-base font-bold mb-2" style={{ color: '#FFFFFF' }}>{s.title}</h3>
              <p className="text-sm leading-relaxed" style={muted}>{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {content.sections.length > 0 && (
        <section className="py-12 sm:py-20 relative overflow-hidden isolate" style={{ background: '#091421', borderTop: '1px solid rgba(255,255,255,0.022)' }}>
          <SectionBackdrop behind />
          <div className={`${content.sections.length === 1 ? 'max-w-4xl' : 'max-w-6xl lg:grid-cols-2'} mx-auto px-4 sm:px-6 lg:px-8 grid gap-5`}>
            {content.sections.map((s, i) => (
              <div key={s.title} className={`p-6 sm:p-8 rounded-2xl ${content.sections.length % 2 === 1 && i === content.sections.length - 1 ? 'lg:col-span-full' : ''}`} style={{ background: '#0C1117', border: '1px solid rgba(255,255,255,0.07)' }}>
                <h2 className="mb-4" style={{ color: 'rgba(255,255,255,0.92)', fontSize: 'clamp(1.25rem,2vw,1.6rem)', lineHeight: 1.3 }}>{s.title}</h2>
                <div className="space-y-3 text-sm leading-relaxed font-light" style={muted}>
                  {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && (
                    <ul className="list-disc pl-5 space-y-2">
                      {s.bullets.map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Section label="How It Works" title={content.stepsTitle}>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {content.steps.map((step, i) => {
            const Icon = stepIcons[i % stepIcons.length];
            return (
              <li key={step.title}>
                <span className="flex items-center justify-center mb-5" style={{ width: 64, height: 64, borderRadius: 14, background: 'rgba(43,128,240,0.10)', border: '1px solid rgba(43,128,240,0.40)' }}>
                  <Icon className="w-7 h-7" strokeWidth={1.6} style={{ color: '#5FA8FF' }} />
                </span>
                <h3 className="text-base font-bold mb-2" style={{ color: '#FFFFFF' }}>{i + 1}. {step.title}</h3>
                <p className="text-sm leading-relaxed font-light" style={muted}>{step.desc}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section label="Integrations" title={content.toolsTitle} alt>
        <ul className="flex flex-wrap justify-center gap-2">
          {content.tools.map((t) => (
            <li key={t} className="px-4 py-2 rounded-xl text-sm" style={{ ...card, color: '#FFFFFF' }}>{t}</li>
          ))}
        </ul>
      </Section>

      {!childrenFirst && children}

      <Section label="FAQ" title="Common questions" narrow>
        <FaqAccordion items={content.faqs} />
      </Section>

      <Section label="Explore" title="Related services and guides" alt>
        <ul className="flex flex-wrap justify-center gap-3 mb-8">
          {content.related.map((r) => (
            <li key={r.href}>
              <Link href={r.href} className="btn-outline inline-flex items-center gap-2">{r.label} <ArrowRight className="w-3.5 h-3.5" /></Link>
            </li>
          ))}
        </ul>
        {articles.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-4">
            {articles.map((a) => (
              <li key={a.slug} className="w-full md:w-[340px]">
                <Link href={`/blog/${a.slug}`} className="block h-full p-5 rounded-2xl hover:border-[#2B80F0]" style={card}>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: accent }}>{a.category}</span>
                  <span className="block mt-2 font-semibold leading-snug" style={{ color: '#FFFFFF' }}>{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <section id="enquire" className="py-12 sm:py-20 relative overflow-hidden isolate scroll-mt-24" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <SectionBackdrop behind />
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <SectionHeader label="Get In Touch" segments={accentLastWord(content.formTitle)} sub="Tell us what you need. We will ask a few questions and send a written quote." />
          <EnquiryForm service={content.serviceName} whatsappText={content.whatsappText} />
        </div>
      </section>
    </div>
  );
}
