import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing-page';
import { JsonLd } from '@/components/json-ld';
import { localBusinessSchema } from '@/lib/schema';
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME, SITE_PHONE, SITE_PHONE_HREF } from '@/lib/site-config';
import { landingPages } from '@/lib/landing-data';
import { buildMetadata } from '@/lib/seo';

const content = landingPages['/software-company-indore'];

export const revalidate = 86400;

export function generateMetadata(): Metadata {
  return buildMetadata({ path: content.path, title: content.metaTitle, description: content.metaDescription });
}

export default function SoftwareCompanyIndorePage() {
  return (
    <LandingPage content={content}>
      <JsonLd data={localBusinessSchema(content.path)} />
      <section className="py-14" style={{ background: '#07111F', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="mb-5" style={{ color: '#FFFFFF' }}>Contact details</h2>
          <address className="not-italic space-y-2" style={{ color: 'rgba(255,255,255,0.75)' }}>
            <p className="font-semibold" style={{ color: '#FFFFFF' }}>{SITE_NAME}</p>
            <p>{SITE_LOCATION}</p>
            <p>Phone and WhatsApp: <a href={SITE_PHONE_HREF} className="underline" style={{ color: '#5FA8FF' }}>{SITE_PHONE}</a></p>
            <p>Email: <a href={`mailto:${SITE_EMAIL}`} className="underline break-all" style={{ color: '#5FA8FF' }}>{SITE_EMAIL}</a></p>
          </address>
        </div>
      </section>
    </LandingPage>
  );
}
