'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Row = { id: number; name: string; message: string; created_at: string };
const MAX = 1000;

function when(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 86400 * 30) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString();
}

export default function Comments({ bookSlug }: { bookSlug: string }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot: humans never see/fill this
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [reported, setReported] = useState<number[]>([]);

  useEffect(() => {
    if (!supabase) return setLoading(false);
    supabase
      .from('comments')
      .select('id,name,message,created_at')
      .eq('book_slug', bookSlug)
      .eq('status', 'approved')
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        setRows((data as Row[]) || []);
        setLoading(false);
      });
  }, [bookSlug]);

  if (!supabase) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) {
      setState('sent'); // quietly ignore bots
      return;
    }
    const msg = message.trim();
    if (!msg || msg.length > MAX) return;
    setState('sending');
    const { error } = await supabase!.from('comments').insert({
      book_slug: bookSlug,
      name: name.trim().slice(0, 40) || 'Anonymous',
      message: msg,
    });
    if (error) return setState('error');
    setState('sent');
    setMessage('');
  };

  const report = async (id: number) => {
    if (reported.includes(id)) return;
    setReported((r) => [...r, id]);
    await supabase!.rpc('report_comment', { comment_id: id });
  };

  return (
    <div className="comments">
      {loading ? (
        <p className="muted">Loading comments&hellip;</p>
      ) : rows.length === 0 ? (
        <p className="muted">No comments yet. Be the first to share your thoughts.</p>
      ) : (
        <ul className="comment-list">
          {rows.map((c) => (
            <li key={c.id} className="panel comment">
              <div className="comment-head">
                <strong>{c.name}</strong>
                <span className="muted">{when(c.created_at)}</span>
              </div>
              <p>{c.message}</p>
              <button className="linkish" onClick={() => report(c.id)} disabled={reported.includes(c.id)}>
                {reported.includes(c.id) ? 'Reported. Thank you.' : 'Report'}
              </button>
            </li>
          ))}
        </ul>
      )}

      {state === 'sent' ? (
        <div className="panel">
          <h3>Thank you!</h3>
          <p>Your comment will appear once Jessie has approved it.</p>
          <button className="btn secondary" onClick={() => setState('idle')}>Write another</button>
        </div>
      ) : (
        <form className="panel comment-form" onSubmit={submit}>
          <label>
            Name <span className="muted">(optional)</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Anonymous" />
          </label>
          <label className="hp" aria-hidden="true">
            Website
            <input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
          </label>
          <label>
            Comment
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={MAX}
              rows={4}
              required
              placeholder="What did you think? Please mark spoilers."
            />
          </label>
          <div className="comment-foot">
            <span className="muted">{message.length}/{MAX} &middot; Comments are reviewed before they appear.</span>
            <button className="btn" disabled={state === 'sending' || !message.trim()}>
              {state === 'sending' ? 'Sending…' : 'Post comment'}
            </button>
          </div>
          {state === 'error' && <p className="error">Something went wrong. Please try again.</p>}
        </form>
      )}
    </div>
  );
}
