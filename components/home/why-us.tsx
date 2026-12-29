'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeIn, StaggerChildren, StaggerItem } from '@/components/fade-in';
import { RevealHeading } from '@/components/reveal-heading';
import { SectionBackdrop } from '@/components/section-backdrop';

export function WhyUs({ items: whyUsList }: { items: { title: string; desc: string }[] }) {
  return (
    <section className="relative py-12 sm:py-20 overflow-hidden" style={{ background: '#091421', borderTop: '1px solid rgba(255,255,255,0.022)' }}>
      <SectionBackdrop />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="label-overline mb-5">Why MetLink</p>
          <RevealHeading style={{ color: 'rgba(255,255,255,0.92)' }} segments={[{ text: 'What sets us ' }, { text: 'apart', accent: true }]} />
          <p className="mt-5 max-w-lg mx-auto text-base font-light" style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}>
            One team for your software, automation and marketing.
          </p>
        </FadeIn>

          {/* Divided columns */}
          <StaggerChildren className="grid sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden border-t border-l border-white/[0.08]">
            {whyUsList.map((item, i) => {
              const color = '#2B80F0';
              const icon = ['/tools/hubspot.svg','/tools/openai.svg','/tools/ga4.svg','/tools/vercel.svg','/tools/google-ads.svg','/tools/kubernetes.svg'][i];
              return (
                <StaggerItem key={item.title}>
                  <div
                    className="group relative h-full p-5 sm:p-8 overflow-hidden transition-colors duration-300"
                    style={{ borderRight: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
                    onMouseMove={e => {
                      const el = e.currentTarget as HTMLElement;
                      const r = el.getBoundingClientRect();
                      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
                      el.style.setProperty('--my', `${e.clientY - r.top}px`);
                    }}
                  >
                    {/* Mouse-following blue reflection */}
                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: `radial-gradient(240px circle at var(--mx,50%) var(--my,30%), ${color}22, transparent 60%)` }} />

                    <div className="relative">
                      {/* Icon tile */}
                      <div className="w-14 h-14 rounded-2xl hidden sm:flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105"
                        style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={icon} alt={item.title} width={30} height={30} loading="lazy" style={{ objectFit: 'contain', filter: 'brightness(1.45) saturate(1.2) drop-shadow(0 0 6px rgba(255,255,255,0.18))' }} />
                      </div>

                      {/* Title */}
                      <h3 className="text-[1.05rem] sm:text-[1.25rem] font-semibold mb-2 sm:mb-3 leading-snug"
                        style={{ color: 'rgba(255,255,255,0.92)', letterSpacing: '-0.02em' }}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm leading-relaxed"
                        style={{ color: 'rgba(255,255,255,0.50)', fontWeight: 300 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerChildren>
        <FadeIn className="flex justify-center mt-10">
          <Link href="/services" className="group inline-flex items-center gap-2 btn-outline">
            View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
