'use client';

import { trackLead } from '@/lib/track';
import { useState, useEffect } from 'react';
import { X, CheckCircle, TrendingUp, Shield, Clock, Zap, ChevronDown } from 'lucide-react';
import { useBudgetOptions } from '@/lib/use-budget-options';

export function PopupForm() {
  const budgetOptions = useBudgetOptions();
  const [open, setOpen]           = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm]           = useState({ name: '', email: '', phone: '', budget: '', message: '' });
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [errors, setErrors]       = useState<Record<string, string>>({});

  // Show once per visitor: after half the page is scrolled, or when the mouse
  // leaves through the top of the window. Never on the contact page.
  useEffect(() => {
    if (localStorage.getItem('ml_popup') || window.location.pathname === '/contact') return;
    const show = () => {
      if (localStorage.getItem('ml_popup')) return;
      localStorage.setItem('ml_popup', '1');
      setOpen(true);
      stop();
    };
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= 0.5) show();
    };
    const onExit = (e: MouseEvent) => { if (!e.relatedTarget && e.clientY <= 0) show(); };
    const stop = () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseout', onExit);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseout', onExit);
    return stop;
  }, []);

  const close = () => setOpen(false);

  const validate = () => {
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = 'Please enter your name.';
    const email = form.email.trim();
    if (!email) er.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) er.email = 'Enter a valid email address.';
    if (form.phone.trim() && !/^[+\d][\d\s().-]{6,}$/.test(form.phone.trim())) er.phone = 'Enter a valid phone number.';
    if (!form.message.trim()) er.message = 'Please share a few details.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          budget: form.budget,
          message: form.message,
          source: 'popup',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed.');
      setSubmitted(true);
      trackLead('form_submit', { source: 'popup' });
      setTimeout(close, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  const inputCls = "w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-all placeholder:text-white/35";
  const inputStyle = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)', color: '#FFFFFF' };
  const inputBorder = 'rgba(255,255,255,0.10)';

  return (
    <div className="fixed inset-x-0 bottom-0 z-[200] flex items-end justify-center px-3 pb-3 sm:inset-0 sm:items-center sm:px-4 sm:pb-0" role="dialog" aria-label="Get a free proposal">
      {/* Backdrop — desktop only; on phones the page stays visible behind the sheet */}
      <div className="hidden sm:block absolute inset-0 animate-fadeInScale"
        style={{ background: 'rgba(5,11,20,0.65)', backdropFilter: 'blur(6px)' }}
        onClick={close} />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[70vh] sm:max-h-[92vh] rounded-2xl overflow-hidden shadow-2xl animate-slideInUp flex flex-col md:flex-row"
        style={{ background: '#0B1628', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 32px 80px rgba(0,0,0,0.5)' }}>

        {/* ── LEFT PANEL ── */}
        <div className="relative md:w-[42%] flex-shrink-0 p-8 hidden md:flex flex-col justify-between overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #0A1322 0%, #0E2138 60%, #07111F 100%)', borderRight: '1px solid rgba(255,255,255,0.08)' }}>

          {/* BG glow */}
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(43,128,240,0.2) 0%, transparent 70%)', filter: 'blur(40px)', transform: 'translate(-30%,-30%)' }} />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)', filter: 'blur(40px)', transform: 'translate(30%,30%)' }} />

          <div className="relative z-10">
            {/* Logo */}
            <img
              src="/WhatsApp_Image_2026-04-30_at_7.30.41_PM-removebg-preview.png"
              alt="MetLink"
              width={559} height={447} loading="lazy"
              style={{ height: 90, width: 'auto', objectFit: 'contain', marginBottom: 20 }}
            />

            <p className="text-[10px] font-black uppercase tracking-[0.35em] mb-3" style={{ color: '#5FA8FF' }}>
              Free consultation
            </p>
            <h2 className="text-2xl font-black text-white leading-tight mb-3">
              Get Your<br />
              <span style={{ color: '#5FA8FF' }}>
                Free Proposal
              </span>
            </h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Tell us what you need and get a written quote.
            </p>

            {/* Trust points */}
            <div className="space-y-3">
              {[
                { icon: <TrendingUp className="w-3.5 h-3.5" />, text: 'Written quote before work starts',  color: '#2B80F0' },
                { icon: <Clock className="w-3.5 h-3.5" />,      text: 'One team from plan to launch', color: '#2B80F0' },
                { icon: <Shield className="w-3.5 h-3.5" />,     text: 'Built around how you work',   color: '#2B80F0' },
                { icon: <Zap className="w-3.5 h-3.5" />,        text: 'Based in Indore',         color: '#2B80F0' },
              ].map(p => (
                <div key={p.text} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ background: `${p.color}20`, color: p.color }}>
                    {p.icon}
                  </div>
                  <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── RIGHT PANEL, form ── */}
        <div className="flex-1 relative flex flex-col overflow-y-auto" style={{ background: '#0B1628' }}>
          {/* Top accent */}
          <div className="h-1 flex-shrink-0" style={{ background: 'linear-gradient(90deg, #2B80F0, #5FA8FF, #2B80F0)' }} />

          <button onClick={close}
            className="absolute top-4 right-4 z-20 p-1.5 rounded-lg transition-all hover:bg-white/10"
            style={{ color: 'rgba(255,255,255,0.45)' }} aria-label="Close">
            <X className="w-4 h-4" />
          </button>

          <div className="p-5 sm:p-8 flex-1 flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-10 animate-fadeInScale">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'linear-gradient(135deg, #2B80F0, #5FA8FF)', boxShadow: '0 0 32px rgba(43,128,240,0.25)' }}>
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-black mb-2" style={{ color: '#FFFFFF' }}>You&apos;re In!</h3>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>Thank you. We have received your enquiry and will contact you.</p>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <h3 className="text-xl font-black mb-1" style={{ color: '#FFFFFF' }}>Get My Free Proposal</h3>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>Fill in the form and we&apos;ll reply about your project.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                  <div>
                    <input type="text" placeholder="Full Name *" value={form.name} aria-invalid={!!errors.name}
                      onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: '' })); }}
                      className={inputCls} style={{ ...inputStyle, borderColor: errors.name ? 'rgba(239,68,68,0.6)' : inputBorder }}
                      onFocus={e => (e.currentTarget.style.borderColor = errors.name ? 'rgba(239,68,68,0.6)' : 'rgba(43,128,240,0.45)')}
                      onBlur={e => (e.currentTarget.style.borderColor = errors.name ? 'rgba(239,68,68,0.6)' : inputBorder)} />
                    {errors.name && <p className="text-xs mt-1.5" style={{ color: '#FCA5A5' }}>{errors.name}</p>}
                  </div>

                  <div>
                    <input type="email" placeholder="Email Address *" value={form.email} aria-invalid={!!errors.email}
                      onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setErrors(p => ({ ...p, email: '' })); }}
                      className={inputCls} style={{ ...inputStyle, borderColor: errors.email ? 'rgba(239,68,68,0.6)' : inputBorder }}
                      onFocus={e => (e.currentTarget.style.borderColor = errors.email ? 'rgba(239,68,68,0.6)' : 'rgba(43,128,240,0.45)')}
                      onBlur={e => (e.currentTarget.style.borderColor = errors.email ? 'rgba(239,68,68,0.6)' : inputBorder)} />
                    {errors.email && <p className="text-xs mt-1.5" style={{ color: '#FCA5A5' }}>{errors.email}</p>}
                  </div>

                  <div>
                    <div className="flex gap-2">
                      <div className="flex items-center gap-2 px-3 py-3 rounded-xl text-sm flex-shrink-0 whitespace-nowrap"
                        style={{ ...inputStyle, color: 'rgba(255,255,255,0.7)' }}>
                        🇮🇳 +91
                      </div>
                      <input type="tel" placeholder="Phone number" value={form.phone} aria-invalid={!!errors.phone}
                        onChange={e => { setForm(p => ({ ...p, phone: e.target.value })); setErrors(p => ({ ...p, phone: '' })); }}
                        className={`${inputCls} flex-1`} style={{ ...inputStyle, borderColor: errors.phone ? 'rgba(239,68,68,0.6)' : inputBorder }}
                        onFocus={e => (e.currentTarget.style.borderColor = errors.phone ? 'rgba(239,68,68,0.6)' : 'rgba(43,128,240,0.45)')}
                        onBlur={e => (e.currentTarget.style.borderColor = errors.phone ? 'rgba(239,68,68,0.6)' : inputBorder)} />
                    </div>
                    {errors.phone && <p className="text-xs mt-1.5" style={{ color: '#FCA5A5' }}>{errors.phone}</p>}
                  </div>

                  <div className="relative">
                    <select value={form.budget}
                      onChange={e => setForm(p => ({ ...p, budget: e.target.value }))}
                      className={`${inputCls} appearance-none cursor-pointer pr-10`}
                      style={{ ...inputStyle, color: form.budget ? '#FFFFFF' : 'rgba(255,255,255,0.45)' }}
                      onFocus={e => (e.currentTarget.style.borderColor = 'rgba(43,128,240,0.45)')}
                      onBlur={e => (e.currentTarget.style.borderColor = inputBorder)}>
                      <option value="" style={{ background: '#0B1628', color: 'rgba(255,255,255,0.45)' }}>Select a Budget Range</option>
                      {budgetOptions.map(b => (
                        <option key={b} value={b} style={{ background: '#0B1628', color: '#FFFFFF' }}>{b}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.4)' }} />
                  </div>

                  <div>
                    <textarea rows={3}
                      placeholder="Please share any information that will help us provide an accurate estimate. *"
                      value={form.message} aria-invalid={!!errors.message}
                      onChange={e => { setForm(p => ({ ...p, message: e.target.value })); setErrors(p => ({ ...p, message: '' })); }}
                      className={`${inputCls} resize-none`} style={{ ...inputStyle, borderColor: errors.message ? 'rgba(239,68,68,0.6)' : inputBorder }}
                      onFocus={e => (e.currentTarget.style.borderColor = errors.message ? 'rgba(239,68,68,0.6)' : 'rgba(43,128,240,0.45)')}
                      onBlur={e => (e.currentTarget.style.borderColor = errors.message ? 'rgba(239,68,68,0.6)' : inputBorder)} />
                    {errors.message && <p className="text-xs mt-1.5" style={{ color: '#FCA5A5' }}>{errors.message}</p>}
                  </div>


                  {error && (
                    <p className="text-xs px-3 py-2.5 rounded-xl" style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', color: '#EF4444' }}>
                      {error}
                    </p>
                  )}

                  <button type="submit" disabled={loading}
                    className="w-full py-3.5 rounded-xl font-black text-sm uppercase tracking-[0.08em] transition-all hover:brightness-95 active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2 text-white"
                    style={{ background: '#2B80F0', boxShadow: '0 4px 16px rgba(43,128,240,0.25)' }}>
                    {loading
                      ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Submitting...</>
                      : 'Submit'}
                  </button>

                  <p className="text-center text-[10px] font-bold" style={{ color: '#2B80F0' }}>
                    We use your details only to reply to you.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
