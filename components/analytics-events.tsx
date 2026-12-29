'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { trackLead } from '@/lib/track';

/** GA4 stays off until a measurement ID is set in NEXT_PUBLIC_GA_ID. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? '';
const CONSENT_KEY = 'ml_analytics_consent';
const subscribe = () => () => {};
const savedConsent = () => localStorage.getItem(CONSENT_KEY) ?? '';

export function AnalyticsEvents() {
  // 'unknown' on the server, so it never renders the banner.
  const saved = useSyncExternalStore(subscribe, savedConsent, () => null);
  const [choice, setConsent] = useState<'yes' | 'no' | null>(null);
  const consent = choice ?? (saved === null ? 'unknown' : saved === 'yes' || saved === 'no' ? saved : 'ask');

  // One listener covers every WhatsApp, phone and email link on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a[href]')?.getAttribute('href') ?? '';
      const page = window.location.pathname;
      if (href.startsWith('https://wa.me/')) trackLead('whatsapp_click', { page });
      else if (href.startsWith('tel:')) trackLead('call_click', { page });
      else if (href.startsWith('mailto:')) trackLead('email_click', { page });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  const choose = (value: 'yes' | 'no') => {
    localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  if (!GA_ID) return null;

  return (
    <>
      {consent === 'yes' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
          <Script id="ga4" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      {consent === 'ask' && (
        <div role="dialog" aria-label="Analytics cookies"
          className="fixed inset-x-3 bottom-3 z-[210] sm:right-auto sm:max-w-sm rounded-2xl p-4"
          style={{ background: '#0B1628', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
          <p className="text-xs leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.75)' }}>
            May we use analytics cookies to see which pages are useful? See our <Link href="/cookies" className="underline">Cookie Policy</Link>.
          </p>
          <div className="flex gap-2">
            <button onClick={() => choose('yes')} className="btn-primary">Accept</button>
            <button onClick={() => choose('no')} className="btn-outline">Decline</button>
          </div>
        </div>
      )}
    </>
  );
}
