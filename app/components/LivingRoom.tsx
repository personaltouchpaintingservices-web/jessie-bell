'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { when } from '@/lib/when';

type Thread = { id: number; title: string; name: string; body: string; pinned: boolean; created_at: string; last_activity_at: string };
type Reply = { id: number; name: string; body: string; created_at: string };

function Report({ kind, id }: { kind: 'thread' | 'reply'; id: number }) {
  const [done, setDone] = useState(false);
  return (
    <button className="linkish" disabled={done}
      onClick={async () => { setDone(true); await supabase!.rpc('report_lounge', { kind, item_id: id }); }}>
      {done ? 'Reported. Thank you.' : 'Report'}
    </button>
  );
}

function Paragraphs({ text }: { text: string }) {
  return <>{text.split(/\n{2,}/).map((p, i) => <p key={i} className="pre">{p}</p>)}</>;
}

/* ---------- Thread list + new-topic form ---------- */
export function ThreadList() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [counts, setCounts] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return setLoading(false);
    (async () => {
      const { data } = await supabase!.from('lounge_threads')
        .select('id,title,name,body,pinned,created_at,last_activity_at')
        .eq('status', 'approved')
        .order('pinned', { ascending: false })
        .order('last_activity_at', { ascending: false })
        .limit(100);
      const list = (data as Thread[]) || [];
      setThreads(list);
      setLoading(false);
      if (list.length) {
        const { data: r } = await supabase!.from('lounge_replies').select('thread_id')
          .eq('status', 'approved').in('thread_id', list.map((t) => t.id));
        const c: Record<number, number> = {};
        (r || []).forEach((x: { thread_id: number }) => { c[x.thread_id] = (c[x.thread_id] || 0) + 1; });
        setCounts(c);
      }
    })();
  }, []);

  if (!supabase) return <p className="muted">The Living Room is closed right now.</p>;

  return (
    <>
      {loading ? <p className="muted">Fluffing the cushions&hellip;</p> : threads.length === 0 ? (
        <p className="muted">No conversations yet. Start the first one below.</p>
      ) : (
        <ul className="lounge-list">
          {threads.map((t) => (
            <li key={t.id}>
              <a className={`panel lounge-item${t.pinned ? ' pinned' : ''}`} href={`/living-room/${t.id}`}>
                <div className="lounge-title">{t.pinned && <span className="pin">Pinned</span>}{t.title}</div>
                <div className="muted lounge-meta">
                  by {t.name} &middot; {counts[t.id] || 0} {counts[t.id] === 1 ? 'reply' : 'replies'} &middot; active {when(t.last_activity_at)}
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
      <h3 className="lounge-new-head" id="start">Start a conversation</h3>
      <NewThread />
    </>
  );
}

function NewThread() {
  const [title, setTitle] = useState('');
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) return setState('sent');
    if (title.trim().length < 3 || !body.trim()) return;
    setState('sending');
    const { error } = await supabase!.from('lounge_threads').insert({
      title: title.trim().slice(0, 120), name: name.trim().slice(0, 40) || 'Anonymous', body: body.trim().slice(0, 2000),
    });
    if (error) return setState('error');
    setState('sent'); setTitle(''); setBody('');
  };

  if (state === 'sent') return (
    <div className="panel">
      <h3>Thanks for starting a conversation!</h3>
      <p>It&rsquo;ll appear here once Jessie has had a look.</p>
      <button className="btn secondary" onClick={() => setState('idle')}>Start another</button>
    </div>
  );

  return (
    <form className="panel comment-form" onSubmit={submit}>
      <label>Topic<input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} required placeholder="What do you want to talk about?" /></label>
      <label>Name <span className="muted">(optional)</span><input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Anonymous" /></label>
      <label className="hp" aria-hidden="true">Website<input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
      <label>Message<textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={2000} rows={5} required /></label>
      <div className="comment-foot">
        <span className="muted">{body.length}/2000 &middot; Text only. Posts appear after approval.</span>
        <button className="btn" disabled={state === 'sending' || title.trim().length < 3 || !body.trim()}>{state === 'sending' ? 'Posting…' : 'Post topic'}</button>
      </div>
      {state === 'error' && <p className="error">Something went wrong. Please try again.</p>}
    </form>
  );
}

/* ---------- Single thread + replies ---------- */
export function ThreadView({ id }: { id: number }) {
  const [thread, setThread] = useState<Thread | null | undefined>(undefined);
  const [replies, setReplies] = useState<Reply[]>([]);

  useEffect(() => {
    if (!supabase) return setThread(null);
    (async () => {
      const { data } = await supabase!.from('lounge_threads')
        .select('id,title,name,body,pinned,created_at,last_activity_at').eq('id', id).eq('status', 'approved').maybeSingle();
      setThread((data as Thread) || null);
      if (data) {
        const { data: r } = await supabase!.from('lounge_replies').select('id,name,body,created_at')
          .eq('thread_id', id).eq('status', 'approved').order('created_at', { ascending: true });
        setReplies((r as Reply[]) || []);
      }
    })();
  }, [id]);

  if (thread === undefined) return <p className="muted">Loading&hellip;</p>;
  if (thread === null) return (
    <div className="panel"><h3>Conversation not found</h3><p>It may be waiting for approval or have been removed.</p>
      <a className="btn secondary" href="/living-room">Back to The Living Room</a></div>
  );

  return (
    <>
      <a className="muted back" href="/living-room">&larr; The Living Room</a>
      <h2>{thread.title}</h2>
      <div className="panel comment">
        <div className="comment-head"><strong>{thread.name}</strong><span className="muted">{when(thread.created_at)}</span></div>
        <Paragraphs text={thread.body} />
        {!thread.pinned && <Report kind="thread" id={thread.id} />}
      </div>
      <ul className="comment-list lounge-replies">
        {replies.map((r) => (
          <li key={r.id} className="panel comment">
            <div className="comment-head"><strong>{r.name}</strong><span className="muted">{when(r.created_at)}</span></div>
            <Paragraphs text={r.body} />
            <Report kind="reply" id={r.id} />
          </li>
        ))}
      </ul>
      <ReplyForm threadId={thread.id} />
    </>
  );
}

function ReplyForm({ threadId }: { threadId: number }) {
  const [name, setName] = useState('');
  const [body, setBody] = useState('');
  const [website, setWebsite] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (website.trim()) return setState('sent');
    if (!body.trim()) return;
    setState('sending');
    const { error } = await supabase!.from('lounge_replies').insert({
      thread_id: threadId, name: name.trim().slice(0, 40) || 'Anonymous', body: body.trim().slice(0, 1000),
    });
    if (error) return setState('error');
    setState('sent'); setBody('');
  };
  if (state === 'sent') return (
    <div className="panel"><h3>Reply sent!</h3><p>It&rsquo;ll show up once Jessie has approved it.</p>
      <button className="btn secondary" onClick={() => setState('idle')}>Reply again</button></div>
  );
  return (
    <form className="panel comment-form" onSubmit={submit}>
      <label>Name <span className="muted">(optional)</span><input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Anonymous" /></label>
      <label className="hp" aria-hidden="true">Website<input value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
      <label>Reply<textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={1000} rows={4} required /></label>
      <div className="comment-foot">
        <span className="muted">{body.length}/1000 &middot; Replies appear after approval.</span>
        <button className="btn" disabled={state === 'sending' || !body.trim()}>{state === 'sending' ? 'Sending…' : 'Post reply'}</button>
      </div>
      {state === 'error' && <p className="error">Something went wrong. Please try again.</p>}
    </form>
  );
}
