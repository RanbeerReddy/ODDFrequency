import { useState } from 'react';
import { isSupabaseConfigured, submitWaitlistEmail } from '../lib/supabase.js';

const LOCAL_REQUESTS_KEY = 'of_email_requests';
const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;

function saveLocalRequest(email, productId) {
  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_REQUESTS_KEY) || '[]');
    const list = Array.isArray(existing) ? existing : [];
    const entry = { email, productId: productId || null, createdAt: new Date().toISOString() };
    localStorage.setItem(LOCAL_REQUESTS_KEY, JSON.stringify([...list.slice(-49), entry]));
    return true;
  } catch {
    return false;
  }
}

export default function WaitlistForm({ productId = null, inputRef = null }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    const clean = email.trim().toLowerCase();
    if (clean.length > 320 || !EMAIL_PATTERN.test(clean)) {
      setResult({ success: false, message: 'Please provide a valid email address.' });
      return;
    }

    if (!isSupabaseConfigured) {
      saveLocalRequest(clean, productId);
      setEmail('');
      setResult({
        success: true,
        local: true,
        message: productId
          ? `Email noted locally for ${productId}. Connect Supabase in .env to send real orders.`
          : 'Email noted locally. Connect Supabase in .env to sync drop signups.'
      });
      return;
    }

    setBusy(true);
    const response = await submitWaitlistEmail(clean, productId);
    setResult(response);
    if (response?.success) setEmail('');
    setBusy(false);
  }

  if (result?.success) {
    return (
      <p role="status" className={'waitlist-notice ' + (result.local ? 'local' : 'success')}>
        {result.message}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className={productId ? 'modal-notify-form' : 'first-freq-form'}>
      {result && <p role="alert" className="waitlist-error">{result.message}</p>}
      <input
        ref={inputRef}
        type="email"
        autoComplete="email"
        placeholder="your.email@example.com"
        value={email}
        required
        maxLength={320}
        disabled={busy}
        onChange={event => { setEmail(event.target.value); setResult(null); }}
        className={productId ? 'modal-notify-input' : 'first-freq-input'}
        aria-label={productId ? `Email for ${productId} order details` : 'Email for new drops'}
      />
      <button type="submit" disabled={busy}
        className={productId ? 'btn-modal-notify' : 'btn-first-freq-submit'}>
        {busy ? 'SAVING…' : productId ? 'SUBMIT' : 'SIGN ME UP'}
      </button>
    </form>
  );
}
