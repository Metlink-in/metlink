import { track as vercelTrack } from '@vercel/analytics';

export type LeadEvent = 'form_submit' | 'whatsapp_click' | 'call_click' | 'email_click';

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/**
 * Records an enquiry action. Google Analytics receives it only after it has been
 * set up and the visitor has accepted analytics cookies. No names, emails or
 * phone numbers are ever sent.
 */
export function trackLead(event: LeadEvent, params: Record<string, string> = {}) {
  window.gtag?.('event', event, params);
  vercelTrack(event, params);
}
