import Link from 'next/link';
import { LandingPage } from '@/components/landing-page';
import { landingPages } from '@/lib/landing-data';
import { getCategoryBySlug } from '@/lib/services-data';
import AutomationExplorer from './automation-explorer';

export const revalidate = 86400;

export default function AutomationFirstPage() {
  const category = getCategoryBySlug('automation-first');

  return (
    <LandingPage content={landingPages['/services/automation-first']}>
      <section className="py-14 sm:py-20" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8" style={{ color: '#FFFFFF' }}>Automation services</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {category?.services.map((svc) => (
              <li key={svc.slug}>
                <Link href={`/services/automation-first/${svc.slug}`} className="block h-full p-5 rounded-2xl hover:border-[#2B80F0]"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <h3 className="text-base font-bold mb-1.5" style={{ color: '#FFFFFF' }}>{svc.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{svc.description}</p>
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
