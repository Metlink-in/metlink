import Link from 'next/link';
import { LandingPage } from '@/components/landing-page';
import { SectionHeader, accentLastWord } from '@/components/section-header';
import { landingPages } from '@/lib/landing-data';
import { getCategoryBySlug } from '@/lib/services-data';
import AutomationExplorer from './automation-explorer';

export const revalidate = 86400;

export default function AutomationFirstPage() {
  const category = getCategoryBySlug('automation-first');

  return (
    <LandingPage content={landingPages['/services/automation-first']} childrenFirst>
      <section className="py-12 sm:py-20" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Automation First" segments={accentLastWord('Automation services')} />
          <ul className="flex flex-wrap justify-center gap-3">
            {category?.services.map((svc) => (
              <li key={svc.slug} className="w-[calc(50%-0.375rem)] lg:w-[calc(25%-0.5625rem)]">
                <Link href={`/services/automation-first/${svc.slug}`} className="block h-full p-4 sm:p-5 rounded-2xl text-center sm:text-left hover:border-[#2B80F0]"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3 className="text-sm sm:text-base font-bold sm:mb-1.5" style={{ color: '#FFFFFF' }}>{svc.name}</h3>
                  <p className="hidden sm:block text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{svc.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <AutomationExplorer />
    </LandingPage>
  );
}
