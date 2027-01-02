import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { PublicShell } from '@/components/public-shell';
import { SITE_URL, SITE_NAME, SITE_EMAIL, SITE_PHONE } from '@/lib/site-config';
import { getSection } from '@/lib/get-section';
import { organizationSchema, websiteSchema } from '@/lib/schema';
import { JsonLd } from '@/components/json-ld';
import { OG_IMAGE } from '@/lib/seo';
import './globals.css';

const dm = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  weight: ['200', '300', '400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MetlinkAI: AI Automation, CRM, ERP & Web Development',
    template: `%s | ${SITE_NAME}`,
  },
  // Favicon/apple-touch/manifest icons are handled by the file-convention
  // app/favicon.ico, app/icon.png, app/apple-icon.png and app/manifest.ts —
  // intentionally not declared here so they don't produce duplicate/conflicting
  // <link> tags (that mismatch was why the favicon wasn't rendering correctly).
  description:
    'MetLink builds websites, custom CRM and ERP software, and WhatsApp and AI automation for growing businesses.',
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: { type: 'website', locale: 'en_IN', siteName: SITE_NAME, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#07111F',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [social, contact] = await Promise.all([
    getSection<Record<string, string>>('social'),
    getSection<Record<string, string>>('contact'),
  ]);

  // '#' is the CMS's unset-placeholder value — only publish real, configured profiles.
  const sameAs = Object.values(social ?? {}).filter((url) => url && url !== '#');
  const orgSchema = organizationSchema({
    sameAs,
    email: contact?.email || SITE_EMAIL,
    telephone: contact?.phone || SITE_PHONE,
  });

  return (
    <html lang="en" className={dm.variable} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema()} />
        <PublicShell>{children}</PublicShell>
        <Analytics />
      </body>
    </html>
  );
}
