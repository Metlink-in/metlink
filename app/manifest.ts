import type { MetadataRoute } from 'next';
import { SITE_NAME } from '@/lib/site-config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: websites, CRM, ERP and automation`,
    short_name: SITE_NAME,
    description:
      'MetlinkAI (MetLink) builds websites, custom CRM and ERP software and WhatsApp, Tally and AI automation, and runs digital marketing. Based in Indore.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07111F',
    theme_color: '#07111F',
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
