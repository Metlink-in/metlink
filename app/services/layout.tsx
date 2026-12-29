import React from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/services',
    title: 'Our Services',
    description: 'Website development, CRM, ERP, Tally and WhatsApp automation, AI and digital marketing services from MetLink in Indore.',
  });
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
