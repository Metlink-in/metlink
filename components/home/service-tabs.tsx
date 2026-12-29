'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Bot, Code, Database, Megaphone } from 'lucide-react';

const AC = '#2B80F0';
const panel = { background: '#0C1117', border: '1px solid rgba(255,255,255,0.07)' };

const services = [
  {
    num: '01', Icon: Code, tab: 'Website',
    title: 'Website development', subtitle: 'Business and ecommerce websites',
    desc: 'Your website should answer a buyer’s questions and make it easy to contact you. We plan the pages, write and design them for phones first, and build them to load fast and be found on Google.',
    builds: ['Business and service websites', 'Ecommerce websites and online payments', 'Enquiry forms, WhatsApp and call buttons', 'Admin panel so your team can edit content'],
    links: [{ label: 'Website development in Indore', href: '/services/software-development/website-development' }],
    vizTitle: 'What You Get',
    bars: [['Design', 'Phones first', 82], ['Search', 'SEO ready', 70], ['Enquiries', 'Form & WhatsApp', 76], ['Content', 'Admin panel', 64]],
    metrics: [['Ecommerce', 'Also built'], ['Written', 'Quote first']],
  },
  {
    num: '02', Icon: Database, tab: 'CRM & ERP',
    title: 'Custom CRM and ERP software', subtitle: 'Software that follows the way you work',
    desc: 'Make each entry once and let sales, store and accounts see the same numbers. A CRM gives every enquiry an owner and a follow-up date. An ERP keeps stock, purchase, dispatch and billing together.',
    builds: ['Leads, follow-ups and quotations', 'Stock, purchase and production', 'Dispatch and billing', 'Works alongside Tally'],
    links: [
      { label: 'Custom CRM development', href: '/services/software-development/crm-development' },
      { label: 'Custom ERP software', href: '/services/software-development/erp-development' },
    ],
    vizTitle: 'What We Connect',
    bars: [['Sales', 'Follow-ups', 80], ['Store', 'Stock', 74], ['Accounts', 'With Tally', 68], ['Management', 'Reports', 76]],
    metrics: [['One entry', 'Shared data'], ['In stages', 'Module by module']],
  },
  {
    num: '03', Icon: Bot, tab: 'Automation',
    title: 'WhatsApp, Tally and AI automation', subtitle: 'Less repeat work for your team',
    desc: 'Automation takes care of replies, reminders, reports and data entry. A person still decides the unusual cases.',
    builds: ['Instant replies and reminders on WhatsApp', 'Tally invoices and payment reminders', 'Orders moved without retyping', 'Document reading and daily reports'],
    links: [
      { label: 'WhatsApp automation', href: '/services/automation-first/whatsapp-automation' },
      { label: 'Tally integration', href: '/services/automation-first/tally-integration' },
      { label: 'Business automation services', href: '/services/automation-first' },
    ],
    vizTitle: 'What We Automate',
    bars: [['Replies', 'WhatsApp', 82], ['Reminders', 'Scheduled', 74], ['Data entry', 'Tally sync', 70], ['Reports', 'Daily', 66]],
    metrics: [['Your tools', 'Connected'], ['A person', 'Handles exceptions']],
  },
  {
    num: '04', Icon: Megaphone, tab: 'Marketing',
    title: 'Digital marketing', subtitle: 'More of the right enquiries',
    desc: 'We work on your Google ranking, run Google and Meta ads and manage social media, then report leads and spend in plain language.',
    builds: ['SEO and Google Business Profile', 'Google and Meta ads', 'Social media content and video', 'Tracking for forms, calls and WhatsApp'],
    links: [{ label: 'Digital marketing company in Indore', href: '/services/digital-marketing' }],
    vizTitle: 'What We Run',
    bars: [['Search', 'SEO', 72], ['Paid ads', 'Google & Meta', 80], ['Social', 'Content & video', 68], ['Tracking', 'Forms & calls', 74]],
    metrics: [['Plain', 'Reports'], ['Leads', 'And spend']],
  },
] as const;

/** Tabbed service panel. Every panel is in the HTML; only the active one is shown. */
export function ServiceTabs() {
  const [active, setActive] = useState('01');

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Tab list */}
      <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible lg:w-[196px] shrink-0 pb-1 lg:pb-0">
        {services.map((s) => {
          const on = active === s.num;
          return (
            <button key={s.num} type="button" onClick={() => setActive(s.num)} aria-pressed={on}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-left whitespace-nowrap lg:w-full shrink-0"
              style={{
                background: on ? 'rgba(43,128,240,0.07)' : 'rgba(255,255,255,0.025)',
                border: `1px solid ${on ? 'rgba(43,128,240,0.21)' : 'rgba(255,255,255,0.06)'}`,
                borderLeft: `3px solid ${on ? AC : 'transparent'}`,
              }}>
              <s.Icon className="w-4 h-4 shrink-0" style={{ color: on ? AC : 'rgba(255,255,255,0.35)' }} />
              <span className="text-sm" style={{ color: on ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.55)', fontWeight: on ? 500 : 400 }}>{s.tab}</span>
            </button>
          );
        })}
        <Link href="/contact" className="mt-2 text-center btn-outline hidden lg:block">Get a quote</Link>
      </div>

      {services.map((s) => (
        <div key={s.num} className={`${active === s.num ? 'flex' : 'hidden'} flex-col md:flex-row gap-5 flex-1 min-w-0`}>
          {/* Summary card */}
          <div className="hidden md:flex md:w-[268px] shrink-0 p-6 rounded-2xl flex-col" style={panel}>
            <div className="flex items-center gap-2.5 mb-6">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(43,128,240,0.13)', border: '1px solid rgba(43,128,240,0.21)' }}>
                <s.Icon className="w-4 h-4" style={{ color: AC }} />
              </span>
              <span className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.vizTitle}</span>
            </div>
            <div className="space-y-4 mb-6 flex-1">
              {s.bars.map(([label, value, width]) => (
                <div key={label}>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</span>
                    <span className="text-[11px] font-medium" style={{ color: AC }}>{value}</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }} aria-hidden>
                    <div className="h-full rounded-full" style={{ width: `${width}%`, background: `linear-gradient(to right, ${AC}88, ${AC})` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2.5 pt-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              {s.metrics.map(([value, label]) => (
                <div key={label} className="text-center">
                  <p className="font-medium leading-tight whitespace-nowrap" style={{ color: AC, fontSize: '0.9rem' }}>{value}</p>
                  <p className="text-[9px] leading-tight mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Description card */}
          <div className="flex-1 min-w-0 p-6 rounded-2xl flex flex-col" style={panel}>
            <p className="text-[10px] uppercase tracking-[0.25em] mb-2" style={{ color: AC }}>{s.num}</p>
            <h2 className="mb-1" style={{ color: 'rgba(255,255,255,0.92)', fontSize: 'clamp(1.25rem,2vw,1.6rem)', lineHeight: 1.25 }}>{s.title}</h2>
            <p className="text-sm mb-4" style={{ color: AC }}>{s.subtitle}</p>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.6)', fontWeight: 300 }}>{s.desc}</p>
            <ul className="grid sm:grid-cols-2 gap-2 mb-6">
              {s.builds.map((b) => (
                <li key={b} className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.7)' }}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: AC }} />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-2">
              {s.links.map((l) => (
                <Link key={l.href} href={l.href} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm hover:-translate-y-0.5"
                  style={{ background: 'rgba(43,128,240,0.08)', border: '1px solid rgba(43,128,240,0.21)', color: '#5FA8FF' }}>
                  {l.label} <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
