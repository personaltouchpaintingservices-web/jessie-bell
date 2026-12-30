'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { supabase } from '@/lib/supabase';

// Email signup shown above the footer on every page (except admin).
// Emails go into the Supabase `subscribers` table; only admins can read it.
export default function Newsletter() {
  const pathname = usePathname() || '/';
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot for bots
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  if (!supabase || pathname.startsWith('/admin')) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) return setState('done');
    const value = email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) || value.length > 254) return setState('error');
    setState('sending');
    const { error } = await supabase!.from('subscribers').insert({ email: value, source: pathname.slice(0, 120) });
    // 23505 = already subscribed: treat it as a success.
    if (error && error.code !== '23505') return setState('error');
    setState('done');
    setEmail('');
  };

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div className="newsletter-inner">
        <div className="eyebrow">Stay close</div>
        <h2 id="newsletter-title">Get new stories first</h2>
        {state === 'done' ? (
          <p className="newsletter-thanks">
            You&rsquo;re on the list, love. 💋 I&rsquo;ll let you know the moment something new comes out.
          </p>
        ) : (
          <>
            <p>
              New releases, bonus art and behind-the-scenes notes from Jessie, straight to your inbox. No spam,
              ever, and you can unsubscribe any time.
            </p>
            <form className="newsletter-form" onSubmit={submit}>
              <label className="hp" aria-hidden="true">
                Website
                <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                placeholder="your@email.com"
                aria-label="Email address"
                maxLength={254}
                required
              />
              <button className="btn pink" disabled={state === 'sending' || !email.trim()}>
                {state === 'sending' ? 'Joining…' : 'Join the list'}
              </button>
            </form>
            {state === 'error' && <p className="error">That didn&rsquo;t work. Please check the address and try again.</p>}
          </>
        )}
      </div>
    </section>
  );
}
