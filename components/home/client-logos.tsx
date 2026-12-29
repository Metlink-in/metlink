'use client';

// A client component so the looped logos are not sent a second time in the page data.
import Image from 'next/image';
import { SectionBackdrop } from '@/components/section-backdrop';

export interface ClientLogo { name: string; industry: string; color: string; logo?: string }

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

export function ClientLogos({ clients }: { clients: ClientLogo[] }) {
  return (
    <section className="relative isolate overflow-hidden py-16 sm:py-20" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.022)' }}>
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
  );
}
