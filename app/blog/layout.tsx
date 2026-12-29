import React from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/blog',
    title: 'Blog: AI, Software and Marketing Guides',
    description: 'Guides on AI, automation, software and digital marketing from MetLink, a company in Indore, for owners and teams of growing businesses.',
  });
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
