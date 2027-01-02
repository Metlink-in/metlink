// Single source of truth for the canonical, absolute site URL.
// Reuses the existing NEXT_PUBLIC_BASE_URL env var (already used for
// server-side fetches in the blog/portfolio detail pages) so there's one
// variable, not two, controlling "what host is this site on".
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.metlinkai.com').replace(/\/+$/, '');

/**
 * The name told to search engines and used in page titles. It matches the domain and
 * keeps the site apart from Metlink, the public transport service in New Zealand.
 */
export const SITE_NAME = 'MetlinkAI';
/** The short name, as written in the logo. */
export const SITE_ALT_NAME = 'MetLink';

// Contact details. Page text, legal pages, forms, emails and structured data
// all read from here so they stay identical everywhere.
export const SITE_EMAIL = 'jiteshbawaskar05@gmail.com';
export const SITE_PHONE = '+91 86023 33400';
export const SITE_PHONE_HREF = 'tel:+918602333400';
export const SITE_CITY = 'Indore';
export const SITE_REGION = 'Madhya Pradesh';
export const SITE_LOCATION = `${SITE_CITY}, ${SITE_REGION}, India`;
export const WHATSAPP_NUMBER = '918602333400';

export function whatsappHref(message = "Hi MetLink, I'd like to enquire about your service.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
