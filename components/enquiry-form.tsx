'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { trackLead } from '@/lib/track';
import { SITE_PHONE, SITE_PHONE_HREF, whatsappHref } from '@/lib/site-config';

const fieldClass = 'w-full px-4 py-3 text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2B80F0] placeholder:text-white/35';
const fieldStyle = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#FFFFFF' };

/** Short enquiry form used on service pages. Sends to the same place as the contact form. */
export function EnquiryForm({ service, whatsappText }: { service: string; whatsappText?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'), email: fd.get('email'), phone: fd.get('phone'),
          message: fd.get('message'), service, source: 'service-page',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState('sent');
      trackLead('form_submit', { source: 'service-page', service });
    } catch (err) {
      setState('idle');
      setError((err instanceof Error && err.message) || `We could not send your message. Please call us on ${SITE_PHONE}.`);
    }
  };

  return (
    <div className="rounded-3xl p-6 sm:p-8" style={{ background: '#0B1628', border: '1px solid rgba(255,255,255,0.1)' }}>
      {state === 'sent' ? (
        <div role="status" className="text-center py-10">
          <CheckCircle className="w-10 h-10 mx-auto mb-4" style={{ color: '#5FA8FF' }} />
          <p className="text-lg font-semibold mb-1" style={{ color: '#FFFFFF' }}>Enquiry sent</p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>Thank you. We have received it and will contact you.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input name="name" required placeholder="Your name *" aria-label="Your name" autoComplete="name" className={fieldClass} style={fieldStyle} />
            <input name="phone" type="tel" placeholder="Phone or WhatsApp" aria-label="Phone or WhatsApp number" autoComplete="tel" className={fieldClass} style={fieldStyle} />
          </div>
          <input name="email" type="email" required placeholder="Email *" aria-label="Email" autoComplete="email" className={fieldClass} style={fieldStyle} />
          <textarea name="message" required rows={4} placeholder="What do you need? *" aria-label="What do you need?" className={`${fieldClass} resize-none`} style={fieldStyle} />
          {error && (
            <p role="alert" className="text-sm px-3 py-2.5 rounded-xl" style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5' }}>{error}</p>
          )}
          <button type="submit" disabled={state === 'sending'}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ background: '#2B80F0' }}>
            {state === 'sending' ? 'Sending…' : <>Get a written quote <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>
      )}
      <div className="flex flex-wrap gap-3 justify-center mt-5">
        <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn-primary">WhatsApp us</a>
        <a href={SITE_PHONE_HREF} className="btn-outline inline-flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {SITE_PHONE}</a>
      </div>
    </div>
  );
}
