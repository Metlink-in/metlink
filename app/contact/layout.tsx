import React from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/contact',
    title: 'Contact Us',
    description:
      'Call, WhatsApp or email MetLink in Indore, or send an enquiry about a website, CRM, ERP, automation or marketing. Get a written quote.',
  });
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
