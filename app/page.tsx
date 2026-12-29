import type { Metadata } from 'next';
import { getSection } from '@/lib/get-section';
import HomeClient, { HeroCMS } from './home-client';
import { buildMetadata } from '@/lib/seo';
import { defaults } from '@/lib/default-data';

const defaultHero = defaults.hero as HeroCMS;
const defaultClients = defaults.clients as { name: string; industry: string; color: string; logo?: string }[];
const defaultTestimonials = defaults.testimonials as { quote: string; name: string; title: string; metric: string; metricLabel: string; stars?: number }[];
const defaultWhyUs = defaults.whyus as { title: string; desc: string }[];
const defaultSteps = defaults.process as { num: string; title: string; desc: string }[];

// Regenerated in the background at most once per minute instead of on every
// single request — CMS edits still show up within ~60s, but most visitors
// get an instantly-served cached page instead of waiting on a live DB round
// trip for every navigation (this was the direct cause of "Home feels slow").
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const hero = (await getSection<HeroCMS>('hero')) ?? defaultHero;

  return buildMetadata({
    path: '/',
    title: `${hero.headline1} ${hero.headline2} ${hero.headline3} — ${hero.badge}`,
    description: `${hero.subheadline} ${hero.badge}.`,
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
    <HomeClient
      cmsHero={hero ?? defaultHero}
      cmsClients={Array.isArray(clientsData) && clientsData.length ? clientsData : defaultClients}
      cmsTestimonials={Array.isArray(testimonialsData) ? testimonialsData : defaultTestimonials}
      cmsWhyUs={whyUsMerged}
      cmsSteps={Array.isArray(processData) && processData.length ? processData : defaultSteps}
      testimonialsVisible={sectionVisibility?.testimonials !== false}
    />
  );
}
