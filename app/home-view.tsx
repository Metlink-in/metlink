import Link from 'next/link';
import { ArrowRight, Star, CalendarDays, FileText, Rocket, Wrench, Users, ArrowUpRight, MapPin, Globe, Boxes, Receipt, MessageCircle, Megaphone } from 'lucide-react';
import { HeroVideo } from '@/components/hero-video';
import { CountUp } from '@/components/count-up';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/fade-in';
import { ServiceTabs } from '@/components/home/service-tabs';
import { SectionHeader } from '@/components/section-header';
import { SectionBackdrop } from '@/components/section-backdrop';
import { FaqAccordion } from '@/components/faq-accordion';
import { JsonLd } from '@/components/json-ld';
import { ToolsStrip } from '@/components/home/tools-strip';
import { TechStack } from '@/components/home/tech-stack';
import { WhyUs } from '@/components/home/why-us';
import { ClientLogos, type ClientLogo } from '@/components/home/client-logos';
import { faqSchema } from '@/lib/schema';

const BG = '#07111F';
const BG2 = '#091421';
const BDR = '1px solid rgba(255,255,255,0.022)';
const card = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' };
const soft = { color: 'rgba(255,255,255,0.65)' };

export interface HeroCMS { badge: string; headline1: string; headline2: string; headline3: string; subheadline: string; cta1Text: string; cta1Href: string; cta2Text: string; cta2Href: string; stat1Value?: string; stat1Label?: string; stat2Value?: string; stat2Label?: string; stat3Value?: string; stat3Label?: string; stat4Value?: string; stat4Label?: string }
export interface Testimonial { quote: string; name: string; title: string; metric: string; metricLabel: string; stars?: number }

interface Props {
  hero: HeroCMS;
  clients: ClientLogo[];
  testimonials: Testimonial[];
  whyUs: { title: string; desc: string }[];
  steps: { num: string; title: string; desc: string }[];
}

const problems = [
  { problem: 'Our website brings no enquiries', link: 'Website development', href: '/services/software-development/website-development' },
  { problem: 'Leads are forgotten or followed up late', link: 'Custom CRM development', href: '/services/software-development/crm-development' },
  { problem: 'Stock, orders and accounts do not match', link: 'Custom ERP software', href: '/services/software-development/erp-development' },
  { problem: 'We type the same data into Tally again', link: 'Tally integration', href: '/services/automation-first/tally-integration' },
  { problem: 'We cannot reply on WhatsApp in time', link: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' },
  { problem: 'Marketing spend is not bringing enough leads', link: 'Digital marketing', href: '/services/digital-marketing' },
];

const heroTiles = [
  { title: 'Websites', sub: 'Business & online stores', href: '/services/software-development/website-development', Icon: Globe },
  { title: 'CRM', sub: 'Leads & follow-ups', href: '/services/software-development/crm-development', Icon: Users },
  { title: 'ERP', sub: 'Stock, purchase & billing', href: '/services/software-development/erp-development', Icon: Boxes },
  { title: 'Tally', sub: 'No double data entry', href: '/services/automation-first/tally-integration', Icon: Receipt },
  { title: 'WhatsApp', sub: 'Replies & reminders', href: '/services/automation-first/whatsapp-automation', Icon: MessageCircle },
  { title: 'Marketing', sub: 'SEO, ads & social', href: '/services/digital-marketing', Icon: Megaphone },
];

const faqs = [
  { q: 'What does MetlinkAI do?', a: 'MetlinkAI, also written MetLink, is a software and marketing company in Indore. We build websites, custom CRM and ERP software, WhatsApp, Tally and AI automation, and run digital marketing.' },
  { q: 'How much will my project cost?', a: 'It depends on what you need, how many people will use it and which tools it must connect to. We send a written quote with the scope before any work starts.' },
  { q: 'Do you work with businesses outside Indore?', a: 'Yes. We are based in Indore and work with businesses across India online.' },
  { q: 'Can you work with the software we already use?', a: 'Usually, yes. We check how your current tools can exchange data, such as Tally, Zoho, Shopify or WhatsApp, and tell you what is possible before you commit.' },
  { q: 'We are not sure what we need. Can you help?', a: 'Yes. Tell us the problem in your own words: what takes time, what gets missed and what you want to see. We suggest a first step, which may be smaller than a full system.' },
  { q: 'Do you help after the launch?', a: 'Yes. Support terms, what is covered and what is billed separately are agreed with you in writing.' },
];

function Band({ alt, children, id }: { alt?: boolean; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="relative isolate overflow-hidden py-12 sm:py-20" style={{ background: alt ? BG2 : BG, borderTop: BDR }}>
      <SectionBackdrop behind />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function HomeView({ hero, clients, testimonials, whyUs, steps }: Props) {
  const stepIcons = [CalendarDays, FileText, Wrench, Rocket];
  const stats = [
    [hero.stat1Value, hero.stat1Label], [hero.stat2Value, hero.stat2Label],
    [hero.stat3Value, hero.stat3Label], [hero.stat4Value, hero.stat4Label],
  ].filter(([value]) => value);

  return (
    <div className="w-full overflow-x-hidden" style={{ background: BG }}>
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero: fills the first screen on desktop, stat cards included */}
      <section className="home-hero relative flex flex-col lg:min-h-[min(100svh,880px)]" style={{ background: '#050B14', paddingTop: '104px' }}>
        <div className="absolute inset-0 pointer-events-none z-0" style={{ overflow: 'clip', transform: 'translateZ(0)' }}>
          {/* Still image, then video on wide screens */}
          <HeroVideo />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,11,20,0.74) 0%, rgba(5,11,20,0.55) 38%, rgba(5,11,20,0.8) 76%, #050B14 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 34%, rgba(43,128,240,0.20) 0%, transparent 60%)', mixBlendMode: 'screen' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(2,2,2,0.62) 100%)' }} />
          <div className="absolute bottom-0 inset-x-0 h-48" style={{ background: 'linear-gradient(to top, #050B14 0%, transparent 100%)' }} />
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 text-center">
          <h1 className="mb-4" style={{ fontWeight: 200, lineHeight: 1.12, letterSpacing: '-0.038em', fontSize: 'clamp(2.1rem,3.9vw,3.6rem)', textWrap: 'balance' }}>
            <span style={{ color: 'rgba(255,255,255,0.95)', display: 'block' }}>{hero.headline1}</span>{' '}
            <span style={{ display: 'block', paddingBottom: '0.08em', background: 'linear-gradient(135deg, #8CC2FF 0%, #2B80F0 50%, #1A6BD6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{hero.headline2}</span>
          </h1>
          <p className="mb-6 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(0.95rem,1.2vw,1.05rem)', lineHeight: 1.7, fontWeight: 300 }}>
            {hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href={hero.cta1Href} className="group inline-flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl text-sm font-semibold hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #2B80F0, #1A6BD6)', color: '#FFFFFF', boxShadow: '0 10px 30px rgba(43,128,240,0.35)' }}>
              {hero.cta1Text}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link href={hero.cta2Href} className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl text-sm font-medium hover:-translate-y-0.5"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.16)', color: 'rgba(255,255,255,0.88)' }}>
              {hero.cta2Text}
            </Link>
          </div>
        </div>

        {/* Services and figures, as one panel */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
          <div className="rounded-2xl p-px" style={{ background: 'linear-gradient(180deg, rgba(95,168,255,0.45) 0%, rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.06) 100%)', boxShadow: '0 24px 60px rgba(0,0,0,0.45), 0 0 50px rgba(43,128,240,0.14)' }}>
            <div className="rounded-[15px] overflow-hidden" style={{ background: '#0A1626' }}>
              {/* The 1px gap over a light background draws the dividers */}
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-px" style={{ background: 'rgba(255,255,255,0.08)' }}>
                {heroTiles.map((t) => (
                  <li key={t.href} style={{ background: '#0A1626' }}>
                    <Link href={t.href} className="group flex items-center gap-3 h-full px-3 sm:px-5 py-3 sm:py-4 text-left transition-colors hover:bg-[#2B80F0]/10 focus-visible:bg-[#2B80F0]/10">
                      <span className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl flex items-center justify-center text-[#7DB9FF] bg-[#2B80F0]/15 ring-1 ring-inset ring-[#2B80F0]/30 transition-colors group-hover:bg-[#2B80F0] group-hover:text-white">
                        <t.Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm sm:text-base font-semibold leading-tight" style={{ color: '#FFFFFF' }}>{t.title}</span>
                        <span className="hidden sm:block text-[13px] leading-snug mt-1" style={soft}>{t.sub}</span>
                      </span>
                      {/* Wrapper, because a global rule sets display on every svg */}
                      <span className="hidden sm:block ml-auto shrink-0">
                        <ArrowUpRight className="w-4 h-4 text-white/30 transition-all group-hover:text-[#7DB9FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-12 gap-y-2 px-4 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(43,128,240,0.07)' }}>
                {stats.map(([value, label]) => (
                  <li key={label} className="flex items-baseline gap-2">
                    <span style={{ color: '#FFFFFF', fontSize: '1.35rem', fontWeight: 700, lineHeight: 1 }}><CountUp value={value as string} /></span>
                    <span className="text-[11px] uppercase tracking-[0.14em]" style={soft}>{label}</span>
                  </li>
                ))}
                <li className="hidden sm:flex items-center gap-2 text-[13px]" style={soft}>
                  <MapPin className="w-4 h-4" style={{ color: '#5FA8FF' }} />
                  Based in Indore, working across India
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ToolsStrip />

      <Band id="services">
        <SectionHeader label="Services" segments={[{ text: 'What do you want to ' }, { text: 'fix', accent: true }, { text: '?' }]} sub="Start with the problem. Pick the one closest to yours." />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
          {problems.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="flex flex-col justify-between gap-2 h-full px-5 py-4 rounded-xl hover:border-[#2B80F0]" style={card}>
                <span className="text-base font-semibold leading-snug" style={{ color: '#FFFFFF' }}>{p.problem}</span>
                <span className="inline-flex items-center gap-2 text-sm" style={{ color: '#5FA8FF' }}>{p.link} <ArrowRight className="w-4 h-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
        <ServiceTabs />
      </Band>

      <ClientLogos clients={clients} />

      {testimonials.length > 0 && (
        <Band>
          <SectionHeader label="Success Stories" segments={[{ text: 'What our clients ' }, { text: 'say', accent: true }]} />
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col p-8 rounded-2xl" style={card}>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.stars ?? 5 }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-current" style={{ color: '#FBBF24' }} />)}
                </div>
                <blockquote className="text-sm leading-relaxed mb-6 flex-1" style={soft}>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <p className="text-sm" style={{ color: '#FFFFFF' }}>{t.name}</p>
                  <p className="text-xs" style={soft}>{t.title}</p>
                  {t.metric && <p className="text-xs mt-2" style={soft}>{t.metric} {t.metricLabel}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        </Band>
      )}

      <section id="process" className="relative overflow-hidden py-12 sm:py-20" style={{ background: BG2, borderTop: BDR, borderBottom: BDR }}>
        <SectionBackdrop tint="#10B981" tint2="#2B80F0" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="How It Works" segments={[{ text: 'How a project ' }, { text: 'runs', accent: true }]} sub="A simple four-step path from first hello to launch." />
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {steps.map((step, i) => {
              const Icon = stepIcons[i % stepIcons.length];
              return (
                <StaggerItem key={step.title}>
                  <div className="flex items-center justify-center mb-6" style={{ width: 64, height: 64, borderRadius: 14, background: 'rgba(43,128,240,0.10)', border: '1px solid rgba(43,128,240,0.40)' }}>
                    <Icon className="w-7 h-7" strokeWidth={1.6} style={{ color: '#5FA8FF' }} />
                  </div>
                  <h3 className="mb-3" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.15rem' }}>{i + 1}. {step.title}</h3>
                  <p style={{ ...soft, fontSize: '0.95rem', lineHeight: 1.75 }}>{step.desc}</p>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      <TechStack />
      <WhyUs items={whyUs} />

      {/* Questions */}
      <section className="relative overflow-hidden py-12 sm:py-20" style={{ background: BG, borderTop: BDR }}>
        <SectionBackdrop />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="FAQ" segments={[{ text: 'Common ' }, { text: 'questions', accent: true }]} sub="Straight answers before you contact us." />
          <FadeIn className="mb-10">
            <FaqAccordion items={faqs} />
          </FadeIn>
          <p className="text-center mb-8" style={soft}>
            Looking for a <Link href="/software-company-indore" className="underline" style={{ color: '#5FA8FF' }}>software company in Indore</Link>? Call, WhatsApp or send us your requirement.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/contact" className="group inline-flex items-center gap-2.5 font-medium btn-primary">
              Get a written quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/blog" className="inline-flex items-center gap-2 btn-outline">Read our blog</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
