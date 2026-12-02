'use client';

import { useEffect, useState, type FormEvent } from 'react';

const reasons = [
  'Sign up for early access', 'Become a partner', 'Careers',
  'Participate in research', 'Phoenix storytelling services', 'Investment inquiries',
  'Development collaboration', 'General inquiry', 'Other',
];

export function ContactForm({ email }: { email: string }) {
  const [reason, setReason] = useState('');
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('reason');
    if (requested && reasons.includes(requested)) setReason(requested);
  }, []);
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    setPending(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok || !(await response.json()).received) {
        setStatus('error');
        return;
      }
      form.reset();
      setReason('');
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      setPending(false);
    }
  }

  return <form className="contact-form" method="post" action="/api/contact" onSubmit={submit}>
    <fieldset disabled={pending}>
      <legend className="sr-only">Your inquiry</legend>
      <p className="contact-required">All fields marked * are required.</p>
      <div className="contact-fields">
        <label>Full name *<input name="name" autoComplete="name" maxLength={120} required /></label>
        <label>Email *<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label>Why are you contacting us? *
        <select name="reason" value={reason} onChange={event => setReason(event.target.value)} required>
          <option value="" disabled>Select a reason</option>
          {reasons.map(reason => <option key={reason}>{reason}</option>)}
        </select>
      </label>
      <label>Message *<textarea name="message" rows={5} maxLength={3000} required aria-describedby="contact-note" /></label>
      <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p id="contact-note">We’ll use these details to respond. Please leave out sensitive personal or family information.</p>
      <button className="button" type="submit">{pending ? 'Sending…' : 'Send message'}</button>
    </fieldset>
    {status === 'error'
      ? <p className="contact-feedback" role="alert">We couldn’t confirm your message was received. Please try again, or <a href={`mailto:${email}`}>email us directly</a> to draft your message.</p>
      : <p className="contact-feedback" role="status">{status === 'sent' ? 'Thanks. We received your message.' : ''}</p>}
  </form>;
}
