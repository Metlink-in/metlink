import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle, Star, CalendarDays, FileText, Rocket, Wrench } from 'lucide-react';
import { HeroVideo } from '@/components/hero-video';
import { RevealHeading } from '@/components/reveal-heading';
import { SectionBackdrop } from '@/components/section-backdrop';
import { FaqAccordion } from '@/components/faq-accordion';
import { JsonLd } from '@/components/json-ld';
import { ToolsStrip } from '@/components/home/tools-strip';
import { TechStack } from '@/components/home/tech-stack';
import { WhyUs } from '@/components/home/why-us';
import { faqSchema } from '@/lib/schema';

const BG = '#07111F';
const BG2 = '#091421';
const BDR = '1px solid rgba(255,255,255,0.022)';
const AC = '#2B80F0';
const card = { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' };
const soft = { color: 'rgba(255,255,255,0.65)' };
const headingColor = { color: 'rgba(255,255,255,0.92)' };

export interface HeroCMS { badge: string; headline1: string; headline2: string; headline3: string; subheadline: string; cta1Text: string; cta1Href: string; cta2Text: string; cta2Href: string }
export interface ClientLogo { name: string; industry: string; color: string; logo?: string }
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

const faqs = [
  { q: 'What does MetLink do?', a: 'We are a software and marketing company in Indore. We build websites, custom CRM and ERP software, WhatsApp, Tally and AI automation, and run digital marketing.' },
  { q: 'How much will my project cost?', a: 'It depends on what you need, how many people will use it and which tools it must connect to. We send a written quote with the scope before any work starts.' },
  { q: 'Do you work with businesses outside Indore?', a: 'Yes. We are based in Indore and work with businesses across India online.' },
  { q: 'Can you work with the software we already use?', a: 'Usually, yes. We check how your current tools can exchange data, such as Tally, Zoho, Shopify or WhatsApp, and tell you what is possible before you commit.' },
  { q: 'We are not sure what we need. Can you help?', a: 'Yes. Tell us the problem in your own words: what takes time, what gets missed and what you want to see. We suggest a first step, which may be smaller than a full system.' },
  { q: 'Do you help after the launch?', a: 'Yes. Support terms, what is covered and what is billed separately are agreed with you in writing.' },
];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 p-4 rounded-2xl text-sm" style={card}>
          <CheckCircle className="w-5 h-5 shrink-0" style={{ color: AC }} />
          <span style={{ color: '#FFFFFF' }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function PageLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 btn-outline">
      {children} <ArrowRight className="w-4 h-4" />
    </Link>
  );
}

function Band({ alt, children, id }: { alt?: boolean; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="relative isolate overflow-hidden py-16 sm:py-24" style={{ background: alt ? BG2 : BG, borderTop: BDR }}>
      <SectionBackdrop behind />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

function ClientCard({ c, hidden }: { c: ClientLogo; hidden?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center shrink-0 gap-3" aria-hidden={hidden || undefined}>
      {c.logo ? (
        <div className="flex items-center justify-center" style={{ height: 72, width: 180 }}>
          <Image src={c.logo} alt={c.name ? `${c.name} logo` : 'Client logo'} width={180} height={72} sizes="180px" loading="lazy"
            className="w-full h-full object-contain opacity-90 transition hover:opacity-100 hover:scale-105" />
        </div>
      ) : (
        c.name && <p className="font-black text-lg tracking-wide whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.6)' }}>{c.name}</p>
      )}
    </div>
  );
}

export function HomeView({ hero, clients, testimonials, whyUs, steps }: Props) {
  const stepIcons = [CalendarDays, FileText, Wrench, Rocket];

  return (
    <div className="w-full overflow-x-hidden" style={{ background: BG }}>
      <JsonLd data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="relative flex flex-col" style={{ background: '#050B14', paddingTop: '120px' }}>
        <div className="absolute inset-0 pointer-events-none z-0" style={{ overflow: 'clip', transform: 'translateZ(0)' }}>
          {/* Still image, then video on wide screens */}
          <HeroVideo />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(5,11,20,0.74) 0%, rgba(5,11,20,0.55) 38%, rgba(5,11,20,0.8) 76%, #050B14 100%)' }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 34%, rgba(43,128,240,0.20) 0%, transparent 60%)', mixBlendMode: 'screen' }} />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)', backgroundSize: '32px 32px', opacity: 0.5 }} />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 45%, rgba(2,2,2,0.62) 100%)' }} />
          <div className="absolute bottom-0 inset-x-0 h-48" style={{ background: 'linear-gradient(to top, #050B14 0%, transparent 100%)' }} />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-24 text-center">
          <h1 className="mb-6" style={{ fontWeight: 200, lineHeight: 1.12, letterSpacing: '-0.035em', fontSize: 'clamp(2.25rem,5.4vw,4.75rem)', textWrap: 'balance' }}>
            <span style={{ color: 'rgba(255,255,255,0.92)', display: 'block' }}>{hero.headline1}</span>{' '}
            <span style={{ display: 'block', paddingBottom: '0.08em', background: 'linear-gradient(135deg, #5FA8FF 0%, #2B80F0 40%, #1A6BD6 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{hero.headline2}</span>
          </h1>
          <p className="mb-8 max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.05rem', lineHeight: 1.75, fontWeight: 300 }}>
            {hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href={hero.cta1Href} className="group inline-flex items-center gap-2.5 font-medium btn-primary">
              {hero.cta1Text}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link href={hero.cta2Href} className="inline-flex items-center gap-2 btn-outline">{hero.cta2Text}</Link>
          </div>
        </div>
      </section>

      <ToolsStrip />

      <Band id="services">
        <RevealHeading className="mb-4" style={headingColor} segments={[{ text: 'What do you want to ' }, { text: 'fix', accent: true }, { text: '?' }]} />
        <p className="mb-10 max-w-2xl" style={soft}>Start with the problem. Pick the one closest to yours.</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="flex flex-col justify-between gap-4 h-full p-6 rounded-2xl hover:border-[#2B80F0]" style={card}>
                <span className="text-lg font-semibold leading-snug" style={{ color: '#FFFFFF' }}>{p.problem}</span>
                <span className="inline-flex items-center gap-2 text-sm" style={{ color: '#5FA8FF' }}>{p.link} <ArrowRight className="w-4 h-4" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>

      <Band alt>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <RevealHeading className="mb-5" style={headingColor} segments={[{ text: 'Website ' }, { text: 'development', accent: true }]} />
            <p className="mb-4 leading-relaxed" style={soft}>
              Your website should answer a buyer’s questions and make it easy to contact you. We plan the pages, write and design them for phones first, and build them to load fast and be found on Google.
            </p>
            <p className="mb-8 leading-relaxed" style={soft}>Selling online? We build ecommerce stores with payments, shipping and stock updates.</p>
            <PageLink href="/services/software-development/website-development">Website development in Indore</PageLink>
          </div>
          <Bullets items={['Business and service websites', 'Ecommerce websites and online payments', 'Enquiry forms, WhatsApp and call buttons', 'Admin panel so your team can edit content']} />
        </div>
      </Band>

      <Band>
        <RevealHeading className="mb-5" style={headingColor} segments={[{ text: 'Custom CRM and ERP ' }, { text: 'software', accent: true }]} />
        <p className="mb-10 max-w-2xl leading-relaxed" style={soft}>
          Business software should follow the way you work. Make each entry once and let sales, store and accounts see the same numbers.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { title: 'CRM for your sales team', desc: 'Every enquiry gets an owner and a next follow-up date. Quotations, WhatsApp messages and reports stay with the company, not in one person’s phone.', link: 'Custom CRM development', href: '/services/software-development/crm-development' },
            { title: 'ERP for your operations', desc: 'Stock, purchase, production, dispatch and billing in one system, built module by module. It can work alongside Tally, so accounts stay where they are.', link: 'Custom ERP software', href: '/services/software-development/erp-development' },
          ].map((x) => (
            <div key={x.href} className="flex flex-col p-7 rounded-2xl" style={card}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#FFFFFF' }}>{x.title}</h3>
              <p className="text-sm leading-relaxed mb-6 flex-1" style={soft}>{x.desc}</p>
              <div><PageLink href={x.href}>{x.link}</PageLink></div>
            </div>
          ))}
        </div>
      </Band>

      <Band alt>
        <RevealHeading className="mb-5" style={headingColor} segments={[{ text: 'WhatsApp, Tally and AI ' }, { text: 'automation', accent: true }]} />
        <p className="mb-10 max-w-2xl leading-relaxed" style={soft}>
          Business automation takes the repeat work off your team: replies, reminders, reports and data entry. A person still decides the unusual cases.
        </p>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { title: 'On WhatsApp', desc: 'Reply to enquiries at once, send reminders, take orders and hand the chat to your team when needed.', link: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' },
            { title: 'With Tally', desc: 'Send invoices and payment reminders, and bring website or CRM orders into TallyPrime without typing them again.', link: 'Tally integration', href: '/services/automation-first/tally-integration' },
            { title: 'With AI and workflows', desc: 'Connect your tools, read documents, sort messages and prepare daily reports.', link: 'Business automation services', href: '/services/automation-first' },
          ].map((x) => (
            <div key={x.href} className="flex flex-col p-7 rounded-2xl" style={card}>
              <h3 className="text-xl font-semibold mb-3" style={{ color: '#FFFFFF' }}>{x.title}</h3>
              <p className="text-sm leading-relaxed mb-6 flex-1" style={soft}>{x.desc}</p>
              <div><PageLink href={x.href}>{x.link}</PageLink></div>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <RevealHeading className="mb-5" style={headingColor} segments={[{ text: 'Digital ' }, { text: 'marketing', accent: true }]} />
            <p className="mb-8 leading-relaxed" style={soft}>
              More of the right enquiries, and a clear view of where they came from. We work on your Google ranking, run Google and Meta ads and manage social media, then report leads and spend in plain language.
            </p>
            <PageLink href="/services/digital-marketing">Digital marketing company in Indore</PageLink>
          </div>
          <Bullets items={['SEO and Google Business Profile', 'Google and Meta ads', 'Social media content and video', 'Tracking for forms, calls and WhatsApp']} />
        </div>
      </Band>

      <Band alt id="process">
        <div className="text-center mb-14">
          <RevealHeading style={headingColor} segments={[{ text: 'How a project ' }, { text: 'runs', accent: true }]} />
        </div>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {steps.map((step, i) => {
            const Icon = stepIcons[i % stepIcons.length];
            return (
              <li key={step.title}>
                <div className="flex items-center justify-center mb-6" style={{ width: 64, height: 64, borderRadius: 14, background: 'rgba(43,128,240,0.10)', border: '1px solid rgba(43,128,240,0.40)' }}>
                  <Icon className="w-7 h-7" strokeWidth={1.6} style={{ color: '#5FA8FF' }} />
                </div>
                <h3 className="mb-3" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.15rem' }}>{i + 1}. {step.title}</h3>
                <p style={{ ...soft, fontSize: '0.95rem', lineHeight: 1.75 }}>{step.desc}</p>
              </li>
            );
          })}
        </ol>
      </Band>

      {/* Client logos */}
      <section className="relative isolate overflow-hidden py-16 sm:py-20" style={{ background: BG, borderTop: BDR }}>
        <SectionBackdrop behind />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="label-overline text-center mb-10">Brands we have worked with</p>
          <div className="marquee-track relative"
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}>
            <div className="animate-scroll-fwd gap-6 sm:gap-8" style={{ width: 'max-content' }}>
              {[...clients, ...clients].map((c, i) => <ClientCard key={i} c={c} hidden={i >= clients.length} />)}
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <Band alt>
          <p className="label-overline text-center mb-10">What our clients say</p>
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

      <TechStack />
      <WhyUs items={whyUs} />

      {/* Questions */}
      <section className="relative overflow-hidden py-16 sm:py-24" style={{ background: BG, borderTop: BDR }}>
        <SectionBackdrop />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <RevealHeading style={headingColor} segments={[{ text: 'Common ' }, { text: 'questions', accent: true }]} />
          </div>
          <div className="mb-10">
            <FaqAccordion items={faqs} />
          </div>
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
