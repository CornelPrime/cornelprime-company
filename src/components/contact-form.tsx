'use client';

import { useState, type FormEvent } from 'react';
import { company } from '@/content/company';
import { services } from '@/content/services';

/** Nothing is sent from here: the form writes a message and opens it in your own app. */
export function ContactForm() {
  const [opened, setOpened] = useState('');
  function send(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const form = new FormData(e.currentTarget), get = (k: string): string => String(form.get(k) ?? '').trim();
    const by = (e.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
    const text = [`Hello Cornelprime, my name is ${get('name')}${get('org') ? ` from ${get('org')}` : ''}.`, `I’d like to talk about: ${get('need')}`, get('message')].join('\n\n');
    if (by === 'email') {
      location.href = `mailto:${company.email}?subject=${encodeURIComponent(`Project enquiry from ${get('name')}`)}&body=${encodeURIComponent(text)}`;
      setOpened('Your email app should now be open with the message ready to send.');
    } else {
      open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setOpened('WhatsApp should now be open with the message ready to send.');
    }
  }
  return (
    <form className="ask" onSubmit={send}>
      <label>Your name<input name="name" autoComplete="name" required /></label>
      <label>Company <small>(optional)</small><input name="org" autoComplete="organization" /></label>
      <label className="full">What do you need?
        <select name="need">{[...services.map((s) => s.name), 'Something else'].map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label className="full">Tell us about it<textarea name="message" rows={6} required placeholder="What you’re trying to do, who it’s for, and when you need it" /></label>
      <div className="full actions">
        <button className="btn" value="whatsapp">Send on WhatsApp</button>
        <button className="btn btn-line" value="email">Send by email</button>
      </div>
      <p className="full" role="status">{opened || 'This opens your own app with the message written. You press send.'}</p>
    </form>
  );
}
