'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const MAX = 3000;

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  if (!supabase) return <p className="muted">The contact form isn&rsquo;t available right now.</p>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) return setState('sent');
    const msg = message.trim();
    if (!name.trim() || !msg) return;
    setState('sending');
    const { error } = await supabase!.from('contact_messages').insert({
      name: name.trim().slice(0, 80),
      email: email.trim().slice(0, 200) || null,
      message: msg.slice(0, MAX),
    });
    if (error) return setState('error');
    setState('sent');
    setName(''); setEmail(''); setMessage('');
  };

  if (state === 'sent')
    return (
      <div className="panel">
        <h3>Message sent 💋</h3>
        <p>Thank you, love. I read every message myself. If you left an email, I&rsquo;ll reply when I can.</p>
        <button className="btn secondary" onClick={() => setState('idle')}>Send another</button>
      </div>
    );

  return (
    <form className="panel comment-form" onSubmit={submit}>
      <label>
        Your name
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} required />
      </label>
      <label>
        Email <span className="muted">(optional, only if you&rsquo;d like a reply)</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} />
      </label>
      <label className="hp" aria-hidden="true">
        Website
        <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
      </label>
      <label>
        Message
        <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={MAX} rows={7} required
          placeholder="Story ideas, feedback, business enquiries, or just say hi." />
      </label>
      <div className="comment-foot">
        <span className="muted">{message.length}/{MAX} &middot; Private: only Jessie sees this.</span>
        <button className="btn" disabled={state === 'sending' || !message.trim() || !name.trim()}>
          {state === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      {state === 'error' && <p className="error">Something went wrong. Please try again.</p>}
    </form>
  );
}
