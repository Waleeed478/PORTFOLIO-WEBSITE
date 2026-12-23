import { useState } from 'react';
import { Send } from 'lucide-react';
import { contact } from '../../content/site';

/**
 * Contact form. By default it opens the visitor's own email app with the
 * message filled in, so it needs no account or key.
 *
 * Optional: if VITE_WEB3FORMS_ACCESS_KEY is set (a public identifier by
 * design), messages are sent through Web3Forms without leaving the page.
 *
 * Spam: a hidden `botcheck` honeypot. If it's ticked, nothing is sent.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const ENDPOINT = 'https://api.web3forms.com/submit';

const MESSAGES = {
  sending: 'Sending…',
  mailto: `Your email app should open with the message ready. If it doesn’t, write to ${contact.email}.`,
  success: 'Thanks — your message has been sent.',
  error: `Something went wrong. You can email me directly at ${contact.email}.`,
};

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | mailto | success | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);

    // Honeypot tripped → silently drop.
    if (data.get('botcheck')) {
      form.reset();
      setStatus('success');
      return;
    }
    // Hand the message to the visitor's own email app. mailto: links use \r\n
    // for line breaks.
    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
      const body = encodeURIComponent(`${data.get('message')}\r\n\r\n${data.get('name')}\r\n${data.get('email')}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus('mailto');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New message from your portfolio',
          from_name: 'Portfolio contact form',
          name: String(data.get('name') ?? '').trim(),
          email: String(data.get('email') ?? '').trim(),
          message: String(data.get('message') ?? '').trim(),
          botcheck: false,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        form.reset();
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const sending = status === 'sending';

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative rounded-card border border-ink-700 bg-ink-900/80 p-6 sm:p-8"
      aria-describedby="contact-form-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="field-label">
            Name
          </label>
          <input id="cf-name" name="name" type="text" required maxLength={100} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="cf-email" className="field-label">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            inputMode="email"
            className="field"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cf-message" className="field-label">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          data-lenis-prevent
          className="field resize-y"
        />
      </div>

      {/* Honeypot — invisible to people, irresistible to bots. */}
      <div className="hp-field" aria-hidden="true">
        <label>
          Leave this unchecked
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={sending} aria-disabled={sending}>
          {sending ? MESSAGES.sending : 'Send message'}
          <Send aria-hidden="true" className="size-4" strokeWidth={2.25} />
        </button>
        <p
          id="contact-form-status"
          role="status"
          aria-live="polite"
          className={`text-small ${status === 'error' ? 'text-ember-300' : 'text-fog-300'}`}
        >
          {status === 'idle' || sending ? '' : MESSAGES[status]}
        </p>
      </div>
    </form>
  );
}
