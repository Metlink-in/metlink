import React from 'react';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return buildMetadata({
    path: '/services/automation-first',
    title: 'Business Automation Services in Indore',
    description: 'We connect the tools you already use and automate follow-ups, reports, invoices and data entry. Tell us one manual task and we will map it.',
  });
}

export default function AutomationFirstLayout({ children }: { children: React.ReactNode }) {
  return children;
}
