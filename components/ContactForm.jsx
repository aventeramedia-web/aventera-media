'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const field =
  'w-full rounded-xl border border-paper/15 bg-black/40 px-4 py-3 text-[15px] text-paper placeholder:text-paper/35 transition-colors focus:border-paper/40 focus:outline-none';

// There is no server to send mail from, so the form fills in an email in the
// visitor's own mail app, addressed to the studio.
export default function ContactForm() {
  const [opened, setOpened] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `New enquiry: ${f.get('service')} — ${f.get('name')}`;
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      f.get('company') ? `Company: ${f.get('company')}` : null,
      `Service: ${f.get('service')}`,
      '',
      f.get('message'),
    ]
      .filter((line) => line !== null)
      .join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={submit} className="space-y-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-paper/70">Name *</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-paper/70">Email *</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={field} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-paper/70">Company</span>
          <input name="company" autoComplete="organization" placeholder="Your company" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-paper/70">What do you need? *</span>
          <select name="service" required defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>
              Choose a service
            </option>
            <option>Launch video</option>
            <option>Podcasting</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm text-paper/70">Message *</span>
        <textarea name="message" required rows={5} placeholder="Tell us about your project…" className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-gradient-to-br from-redBright to-wine px-7 py-3.5 text-[15px] font-medium tracking-[-0.01em] text-paper transition-transform hover:scale-[1.01]"
      >
        Send message
      </button>
      <p role="status" className="text-center text-sm text-paper/50">
        {opened
          ? `Your email app should now be open. If not, write to us at ${site.email}.`
          : 'This opens an email in your own mail app, ready to send.'}
      </p>
    </form>
  );
}
