import type { Metadata } from 'next';
import { getSection } from '@/lib/get-section';
import { HomeView, type HeroCMS } from './home-view';
import { buildMetadata } from '@/lib/seo';
import { defaults } from '@/lib/default-data';
import { withLogoUrls } from '@/lib/client-logos';

const defaultHero = defaults.hero as HeroCMS;
const defaultClients = defaults.clients as { name: string; industry: string; color: string; logo?: string }[];
const defaultTestimonials = defaults.testimonials as { quote: string; name: string; title: string; metric: string; metricLabel: string; stars?: number }[];
const defaultWhyUs = defaults.whyus as { title: string; desc: string }[];
const defaultSteps = defaults.process as { num: string; title: string; desc: string }[];

// Served from cache and rebuilt at most once a day. Admin saves revalidate it sooner.
export const revalidate = 86400;

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/',
    title: 'MetlinkAI: AI Automation, CRM, ERP & Web Development',
    description: 'MetlinkAI (MetLink) builds websites, custom CRM and ERP software, and WhatsApp and AI automation for growing businesses. Based in Indore.',
  });
}

export default async function Page() {
  const [hero, clientsData, testimonialsData, whyusData, processData, sectionVisibility] = await Promise.all([
    getSection<HeroCMS>('hero'),
    getSection<typeof defaultClients>('clients'),
    getSection<typeof defaultTestimonials>('testimonials'),
    getSection<typeof defaultWhyUs>('whyus'),
    getSection<typeof defaultSteps>('process'),
    getSection<Record<string, boolean>>('sectionVisibility'),
  ]);

  // Merge CMS text into whyUs while preserving Icon references from static data
  const whyUsMerged = (Array.isArray(whyusData) && whyusData.length ? whyusData : defaultWhyUs)
    .map((w, i) => ({ ...defaultWhyUs[i % defaultWhyUs.length], ...w })) as typeof defaultWhyUs;

  return (
    <HomeView
      hero={hero ?? defaultHero}
      clients={withLogoUrls(Array.isArray(clientsData) && clientsData.length ? clientsData : defaultClients)}
      testimonials={sectionVisibility?.testimonials === false ? [] : Array.isArray(testimonialsData) ? testimonialsData : defaultTestimonials}
      whyUs={whyUsMerged}
      steps={Array.isArray(processData) && processData.length ? processData : defaultSteps}
    />
  );
}
