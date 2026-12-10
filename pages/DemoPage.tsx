import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, CalendarCheck, ShieldCheck, Clock, ChevronDown } from 'lucide-react';
import { linkClick } from '../lib/router';

// Public values: the same project URL and anon key the Licensed app ships to every browser.
// Row-level security only allows inserting into demo_requests, never reading it.
const SUPABASE_URL = 'https://wlevkqzsdbjelrfqqcjk.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndsZXZrcXpzZGJqZWxyZnFxY2prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzODMwNzQsImV4cCI6MjA4Njk1OTA3NH0.DByj6JDSr-rSQBw09iGLS11aO3CwA9Z_8MoNHKx8vkc';

const SEGMENT_OPTIONS = [
  { value: 'government', label: 'Civil aviation authority' },
  { value: 'professional', label: 'Pilot, controller or engineer' },
  { value: 'sme', label: 'Airline, operator or training organization' },
  { value: 'other', label: 'Another regulator or organization' },
];

const inputCls =
  'w-full h-11 rounded-xl border border-border bg-surface px-4 text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40';
const labelCls = 'block text-sm font-medium text-fg mb-1.5';

const DemoPage: React.FC = () => {
  const initialSegment = new URLSearchParams(window.location.search).get('segment') || 'government';
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    organization: '',
    role: '',
    segment: SEGMENT_OPTIONS.some((o) => o.value === initialSegment) ? initialSegment : 'government',
    message: '',
    website: '', // honeypot: real people leave this empty
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) { setStatus('sent'); return; } // bot
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/demo_requests`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          organization: form.organization.trim(),
          role: form.role.trim() || null,
          segment: form.segment,
          message: form.message.trim() || null,
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus('sent');
    } catch {
      setStatus('error');
      setError("We couldn't send your request. Please try again in a moment.");
    }
  };

  return (
    <section className="pt-32 pb-20 sm:pt-40">
      <div className="container-x grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <p className="eyebrow">Request a demo</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-fg mb-6">See Licensed in action.</h1>
          <p className="text-lg text-muted leading-relaxed mb-10">
            Tell us about your authority and the personnel licenses you manage. We'll get in touch to arrange a
            walkthrough built around your license types.
          </p>
          <ul className="space-y-5">
            {[
              { icon: CalendarCheck, title: 'A walkthrough for your use case', body: 'Applications, approvals, renewals and payments for pilot, controller and engineer licenses.' },
              { icon: ShieldCheck, title: 'Security and verification', body: 'How certificates are issued, stored and verified.' },
              { icon: Clock, title: 'A plan to get started', body: 'What a first pilot could look like for your team.' },
            ].map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-4">
                <div className="icon-tile shrink-0"><Icon className="w-5 h-5" /></div>
                <div>
                  <p className="font-medium text-fg">{title}</p>
                  <p className="text-sm text-muted leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <div className="card p-6 sm:p-8">
            {status === 'sent' ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-fg mb-2">Thanks, we've got your request.</h2>
                <p className="text-muted mb-8">We'll reach out to {form.email || 'you'} soon.</p>
                <a href="/" onClick={linkClick} className="btn-secondary">Back to home</a>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-fg">Book a walkthrough</h2>
                  <p className="text-sm text-muted mt-1">It takes about a minute. Fields marked optional can be left blank.</p>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-3 rounded-xl border border-danger/20 bg-danger/10 p-4 text-sm text-danger">
                    <AlertCircle className="w-5 h-5 shrink-0" /> {error}
                  </div>
                )}

                <fieldset className="space-y-5" aria-labelledby="grp-you">
                  <h3 id="grp-you" className="text-xs font-semibold uppercase tracking-wider text-muted">About you</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="full_name" className={labelCls}>Full name</label>
                      <input id="full_name" required maxLength={120} autoComplete="name" value={form.full_name} onChange={set('full_name')} className={inputCls} placeholder="Jane Okafor" />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelCls}>Work email</label>
                      <input id="email" type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="jane@caa.gov" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="role" className={labelCls}>Job title <span className="text-muted font-normal">(optional)</span></label>
                    <input id="role" maxLength={120} autoComplete="organization-title" value={form.role} onChange={set('role')} className={inputCls} placeholder="Head of Personnel Licensing" />
                  </div>
                </fieldset>

                <fieldset className="space-y-5 pt-8 border-t border-border" aria-labelledby="grp-org">
                  <h3 id="grp-org" className="text-xs font-semibold uppercase tracking-wider text-muted">Your organization</h3>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="organization" className={labelCls}>Organization name</label>
                      <input id="organization" required maxLength={160} autoComplete="organization" value={form.organization} onChange={set('organization')} className={inputCls} placeholder="Civil Aviation Authority" />
                    </div>
                    <div>
                      <label htmlFor="segment" className={labelCls}>Type of organization</label>
                      <div className="relative">
                        <select id="segment" value={form.segment} onChange={set('segment')} className={`${inputCls} appearance-none pr-10 cursor-pointer`}>
                          {SEGMENT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className={labelCls}>What would you like to see? <span className="text-muted font-normal">(optional)</span></label>
                    <textarea
                      id="message"
                      rows={4}
                      maxLength={2000}
                      value={form.message}
                      onChange={set('message')}
                      className="w-full min-h-[120px] rounded-xl border border-border bg-surface px-4 py-3 text-fg placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 resize-y"
                      placeholder="e.g. the license types you issue and roughly how many renewals you handle each year"
                    />
                  </div>
                </fieldset>

                {/* Honeypot, hidden from people */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />

                <div className="space-y-3">
                  <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
                    {status === 'sending' ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</> : 'Request a demo'}
                  </button>
                  <p className="text-xs text-muted text-center">We'll only use your details to contact you about Licensed.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoPage;
