'use client';

// A client component so the looped logos are not sent a second time in the page data.
import Image from 'next/image';
import { SectionBackdrop } from '@/components/section-backdrop';
import { FadeIn } from '@/components/fade-in';

export interface ClientLogo { name: string; industry: string; color: string; logo?: string }

function ClientCard({ c, hidden }: { c: ClientLogo; hidden?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center shrink-0 gap-3" aria-hidden={hidden || undefined}>
      {c.logo ? (
        <div className="flex items-center justify-center" style={{ height: 88, width: 180 }}>
          <Image src={c.logo} alt={c.name ? `${c.name} logo` : 'Client logo'} width={180} height={88} sizes="180px" loading="lazy"
            className="opacity-90 transition hover:opacity-100 hover:scale-105"
            // Inline, because the global "img { height: auto }" rule overrides height classes.
            style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'brightness(1.15) contrast(1.05)' }} />
        </div>
      ) : (
        c.name && <p className="font-black text-lg tracking-wide whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.6)' }}>{c.name}</p>
      )}
    </div>
  );
}

export function ClientLogos({ clients }: { clients: ClientLogo[] }) {
  return (
    <section className="relative isolate overflow-hidden py-12 sm:py-20" style={{ background: '#091421', borderTop: '1px solid rgba(255,255,255,0.022)', borderBottom: '1px solid rgba(255,255,255,0.022)' }}>
      <SectionBackdrop behind />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-px w-full mb-9" style={{ background: 'linear-gradient(to right, transparent, rgba(43,128,240,0.45) 18%, rgba(43,128,240,0.45) 82%, transparent)' }} />
        <FadeIn className="text-center mb-10">
          <p className="label-overline">Brands we have worked with</p>
        </FadeIn>
        <div className="marquee-track relative"
          style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)' }}>
          <div className="animate-scroll-fwd gap-6 sm:gap-8" style={{ width: 'max-content', animationDuration: '18s' }}>
            {[...clients, ...clients].map((c, i) => <ClientCard key={i} c={c} hidden={i >= clients.length} />)}
          </div>
        </div>
        <div className="h-px w-full mt-9" style={{ background: 'linear-gradient(to right, transparent, rgba(43,128,240,0.4), transparent)' }} />
      </div>
    </section>
  );
}
