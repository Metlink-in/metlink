import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from './site-config';

const SUFFIX = ` | ${SITE_NAME}`;
const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

export const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'MetLink: websites, CRM, ERP and automation, Indore' };

interface SeoInput {
  /** Route path, no domain, no trailing slash — e.g. '/services/digital-marketing/seo'. */
  path: string;
  /** The page name. " | MetLink" is added when the result fits in 60 characters. */
  title: string;
  /**
   * One or more complete sentences, most important first. Whole sentences are
   * added while they fit in 160 characters; nothing is ever cut mid-sentence.
   */
  description: string | string[];
  ogType?: 'website' | 'article';
}

export function pageTitle(name: string): string {
  const clean = name.trim().replace(/\s+/g, ' ');
  return clean.length + SUFFIX.length <= TITLE_MAX ? `${clean}${SUFFIX}` : clean;
}

export function pageDescription(input: string | string[]): string {
  const sentences = (Array.isArray(input) ? input : [input])
    .flatMap((part) => part.trim().replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/))
    .filter(Boolean)
    .map((s) => (/[.!?]$/.test(s) ? s : `${s}.`));

  let result = '';
  for (const s of sentences) {
    const next = result ? `${result} ${s}` : s;
    if (next.length <= DESCRIPTION_MAX) result = next;
  }
  // If even the shortest sentence is too long, keep it whole rather than cut it.
  return result || [...sentences].sort((a, b) => a.length - b.length)[0] || '';
}

export function buildMetadata({ path, title, description, ogType = 'website' }: SeoInput): Metadata {
  const fullTitle = pageTitle(title);
  const desc = pageDescription(description);
  const url = `${SITE_URL}${path === '/' ? '' : path}`;

  return {
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      title: fullTitle,
      description: desc,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [OG_IMAGE.url],
    },
  };
}
