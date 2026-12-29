import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing-page';
import { landingPages } from '@/lib/landing-data';
import { buildMetadata } from '@/lib/seo';

const content = landingPages['/software-company-indore'];

export const revalidate = 86400;

export function generateMetadata(): Metadata {
  return buildMetadata({ path: content.path, title: content.metaTitle, description: content.metaDescription });
}

export default function SoftwareCompanyIndorePage() {
  return <LandingPage content={content} />;
}
