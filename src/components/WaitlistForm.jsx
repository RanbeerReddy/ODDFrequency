import { useState } from 'react';
import { isSupabaseConfigured, submitWaitlistEmail } from '../lib/supabase.js';

export default function WaitlistForm({ productId = null }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setResult(await submitWaitlistEmail(email, productId));
    setBusy(false);
  }

  if (!isSupabaseConfigured) {
    return <p className="waitlist-notice">The waitlist is closed in preview mode. No email addresses are collected.</p>;
  }
  if (result?.success) {
    return <p role="status" className="waitlist-notice success">{result.message}</p>;
  }
  return (
    <form onSubmit={submit} className={productId ? 'modal-notify-form' : 'first-freq-form'}>
      {result && <p role="alert" className="waitlist-error">{result.message}</p>}
      <input type="email" autoComplete="email" placeholder="your.email@example.com"
        value={email} required maxLength={320} disabled={busy}
        onChange={event => { setEmail(event.target.value); setResult(null); }}
        className={productId ? 'modal-notify-input' : 'first-freq-input'}
        aria-label={productId ? 'Email for product updates' : 'Email address for launch list'} />
      <button type="submit" disabled={busy}
        className={productId ? 'btn-modal-notify' : 'btn-first-freq-submit'}>
        {busy ? 'SAVING…' : productId ? 'JOIN LIST' : 'JOIN LAUNCH LIST'}
      </button>
    </form>
  );
}
