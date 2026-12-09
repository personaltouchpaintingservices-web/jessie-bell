'use client';

import { useCallback, useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, SITE_BUCKET } from '@/lib/supabase';
import type { BookRow, JournalPost } from '@/lib/data';

type Tab = 'comments' | 'messages' | 'living room' | 'journal' | 'books';
type CommentRow = { id: number; book_slug: string; name: string; message: string; status: string; report_count: number; created_at: string };

const slugify = (s: string) => s.toLowerCase().trim().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function uploadImage(file: File, folder: string): Promise<string | null> {
  const path = `${folder}/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ''))}.${file.name.split('.').pop()}`;
  const { error } = await supabase!.storage.from(SITE_BUCKET).upload(path, file, { upsert: false });
  if (error) { alert('Upload failed: ' + error.message); return null; }
  return supabase!.storage.from(SITE_BUCKET).getPublicUrl(path).data.publicUrl;
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>('comments');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session || !supabase) { setIsAdmin(null); return; }
    supabase.from('admins').select('user_id').eq('user_id', session.user.id).maybeSingle()
      .then(({ data }) => setIsAdmin(!!data));
  }, [session]);

  if (!supabase) return <section><p>Supabase is not configured.</p></section>;
  if (!session) return <SignIn />;

  return (
    <section className="admin">
      <div className="head">
        <div>
          <div className="eyebrow">Site admin</div>
          <h2>Manage the site</h2>
        </div>
        <div className="buttons">
          <span className="muted">{session.user.email}</span>
          <button className="btn secondary" onClick={() => supabase!.auth.signOut()}>Sign out</button>
        </div>
      </div>
      {isAdmin === null ? <p className="muted">Checking access&hellip;</p> : !isAdmin ? (
        <div className="panel">
          <h3>Account created, waiting for admin access</h3>
          <p>This account ({session.user.email}) isn&rsquo;t an admin yet. Once it&rsquo;s been given admin access, refresh this page.</p>
        </div>
      ) : (
        <>
          <div className="tabs">
            {(['comments', 'messages', 'living room', 'journal', 'books'] as Tab[]).map((t) => (
              <button key={t} className={`tab${tab === t ? ' on' : ''}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <p className="muted">Changes appear on the public site within about a minute.</p>
          {tab === 'comments' && <CommentsAdmin />}
          {tab === 'messages' && <MessagesAdmin />}
          {tab === 'living room' && <LoungeAdmin />}
          {tab === 'journal' && <JournalAdmin />}
          {tab === 'books' && <BooksAdmin />}
        </>
      )}
    </section>
  );
}

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [msg, setMsg] = useState('');
  const go = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    const fn = mode === 'in' ? supabase!.auth.signInWithPassword : supabase!.auth.signUp;
    const { error, data } = await fn.call(supabase!.auth, { email, password });
    if (error) return setMsg(error.message);
    if (mode === 'up' && !data.session) setMsg('Check your email to confirm the account, then sign in.');
  };
  return (
    <section className="admin" style={{ maxWidth: 480 }}>
      <div className="eyebrow">Site admin</div>
      <h2>{mode === 'in' ? 'Sign in' : 'Create admin account'}</h2>
      <form className="panel comment-form" onSubmit={go}>
        <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
        <label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required /></label>
        <button className="btn">{mode === 'in' ? 'Sign in' : 'Create account'}</button>
        {msg && <p className="error">{msg}</p>}
        <button type="button" className="linkish" onClick={() => setMode(mode === 'in' ? 'up' : 'in')}>
          {mode === 'in' ? 'First time? Create an account' : 'Have an account? Sign in'}
        </button>
      </form>
    </section>
  );
}

/* ---------------- Comments ---------------- */
function CommentsAdmin() {
  const [rows, setRows] = useState<CommentRow[]>([]);
  const [filter, setFilter] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const load = useCallback(async () => {
    const { data } = await supabase!.from('comments').select('*').eq('status', filter).order('created_at', { ascending: false }).limit(200);
    setRows((data as CommentRow[]) || []);
  }, [filter]);
  useEffect(() => { load(); }, [load]);
  const setStatus = async (id: number, status: string) => {
    await supabase!.from('comments').update({ status }).eq('id', id); load();
  };
  const remove = async (id: number) => {
    if (!confirm('Delete this comment permanently?')) return;
    await supabase!.from('comments').delete().eq('id', id); load();
  };
  return (
    <div className="admin-block">
      <div className="tabs small">
        {(['pending', 'approved', 'rejected'] as const).map((f) => (
          <button key={f} className={`tab${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      {rows.length === 0 && <p className="muted">Nothing here.</p>}
      {rows.map((c) => (
        <div key={c.id} className="panel comment">
          <div className="comment-head">
            <strong>{c.name} <span className="muted">on {c.book_slug}</span></strong>
            <span className="muted">{new Date(c.created_at).toLocaleString()}{c.report_count ? ` · reported ${c.report_count}x` : ''}</span>
          </div>
          <p>{c.message}</p>
          <div className="buttons">
            {c.status !== 'approved' && <button className="btn" onClick={() => setStatus(c.id, 'approved')}>Approve</button>}
            {c.status !== 'rejected' && <button className="btn secondary" onClick={() => setStatus(c.id, 'rejected')}>Reject</button>}
            <button className="btn secondary" onClick={() => remove(c.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Journal ---------------- */
const emptyPost = { id: 0, slug: '', title: '', body: '', cover_url: null as string | null, published: false, published_at: null as string | null };

function JournalAdmin() {
  const [posts, setPosts] = useState<JournalPost[]>([]);
  const [edit, setEdit] = useState<typeof emptyPost | null>(null);
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    const { data } = await supabase!.from('journal_posts').select('*').order('created_at', { ascending: false });
    setPosts((data as JournalPost[]) || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!edit) return;
    setSaving(true);
    const row = {
      title: edit.title.trim(),
      slug: edit.slug || slugify(edit.title),
      body: edit.body,
      cover_url: edit.cover_url,
      published: edit.published,
      published_at: edit.published ? edit.published_at || new Date().toISOString() : null,
    };
    const { error } = edit.id
      ? await supabase!.from('journal_posts').update(row).eq('id', edit.id)
      : await supabase!.from('journal_posts').insert(row);
    setSaving(false);
    if (error) return alert(error.message);
    setEdit(null); load();
  };
  const remove = async (id: number) => {
    if (!confirm('Delete this post?')) return;
    await supabase!.from('journal_posts').delete().eq('id', id); setEdit(null); load();
  };

  if (edit) return (
    <div className="panel comment-form">
      <label>Title<input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value, slug: edit.id ? edit.slug : slugify(e.target.value) })} /></label>
      <label>Web address<input value={edit.slug} onChange={(e) => setEdit({ ...edit, slug: slugify(e.target.value) })} /></label>
      <label>Picture (optional)
        <input type="file" accept="image/*" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          const url = await uploadImage(f, 'journal'); if (url) setEdit({ ...edit, cover_url: url });
        }} />
      </label>
      {edit.cover_url && <img src={edit.cover_url} alt="" style={{ maxWidth: 240, borderRadius: 4 }} />}
      <label>Post <span className="muted">(leave a blank line between paragraphs)</span>
        <textarea rows={14} value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} />
      </label>
      <label className="check"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published (visible on the site)</label>
      <div className="buttons">
        <button className="btn" onClick={save} disabled={saving || !edit.title.trim()}>{saving ? 'Saving…' : 'Save'}</button>
        <button className="btn secondary" onClick={() => setEdit(null)}>Cancel</button>
        {edit.id > 0 && <button className="btn secondary" onClick={() => remove(edit.id)}>Delete</button>}
      </div>
    </div>
  );

  return (
    <div className="admin-block">
      <button className="btn pink" onClick={() => setEdit({ ...emptyPost })}>+ New journal post</button>
      {posts.map((p) => (
        <button key={p.id} className="panel row-btn" onClick={() => setEdit({ ...p })}>
          <strong>{p.title}</strong>
          <span className="muted">{p.published ? 'Published' : 'Draft'}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------------- Books ---------------- */
const newBook: BookRow = {
  slug: '', title: '', series_label: 'Power Dynamics', status: 'soon', tagline: '', blurb: '', cover_url: null,
  amazon_url: null, sample_heading: null, sample_text: null, sample_after: null, teasers: [], featured: false,
  sort_order: 100, published: true, trailer_url: null, trailer_poster: null,
};

function BooksAdmin() {
  const [books, setBooks] = useState<BookRow[]>([]);
  const [edit, setEdit] = useState<BookRow | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    const { data } = await supabase!.from('books').select('*').order('sort_order');
    setBooks((data as BookRow[]) || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const save = async () => {
    if (!edit) return;
    setSaving(true);
    const { slug, ...rest } = { ...edit, slug: edit.slug || slugify(edit.title) };
    const { error } = isNew
      ? await supabase!.from('books').insert({ slug, ...rest })
      : await supabase!.from('books').update(rest).eq('slug', slug);
    setSaving(false);
    if (error) return alert(error.message);
    setEdit(null); load();
  };

  const field = (label: string, key: keyof BookRow, rows?: number) => (
    <label>{label}
      {rows ? (
        <textarea rows={rows} value={(edit![key] as string) || ''} onChange={(e) => setEdit({ ...edit!, [key]: e.target.value || null })} />
      ) : (
        <input value={(edit![key] as string) || ''} onChange={(e) => setEdit({ ...edit!, [key]: e.target.value || null })} />
      )}
    </label>
  );

  if (edit) return (
    <div className="panel comment-form">
      <label>Title<input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value, slug: isNew ? slugify(e.target.value) : edit.slug })} /></label>
      {field('Series line (e.g. Power Dynamics · Book Two)', 'series_label')}
      <label>Status
        <select value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value as BookRow['status'] })}>
          <option value="new">New release</option>
          <option value="out">Out now</option>
          <option value="soon">Coming soon</option>
          <option value="series">No label</option>
        </select>
      </label>
      {field('One-line tagline (shown on the bookshelf)', 'tagline', 2)}
      {field('Blurb (blank line between paragraphs)', 'blurb', 7)}
      {field('Amazon link for this book', 'amazon_url')}
      <label>Cover
        <input type="file" accept="image/*" onChange={async (e) => {
          const f = e.target.files?.[0]; if (!f) return;
          const url = await uploadImage(f, 'covers'); if (url) setEdit({ ...edit, cover_url: url });
        }} />
      </label>
      {edit.cover_url && <img src={edit.cover_url} alt="" style={{ maxWidth: 160, borderRadius: 4 }} />}
      {field('Sample heading', 'sample_heading')}
      {field('Sample text', 'sample_text', 5)}
      {field('Line after the sample (optional)', 'sample_after')}
      {field('Trailer video (/videos/file.mp4 or a YouTube link)', 'trailer_url')}
      {field('Trailer preview image (optional)', 'trailer_poster')}
      <label>Order on the bookshelf (lower = earlier)
        <input type="number" value={edit.sort_order} onChange={(e) => setEdit({ ...edit, sort_order: Number(e.target.value) })} />
      </label>
      <label className="check"><input type="checkbox" checked={edit.featured} onChange={(e) => setEdit({ ...edit, featured: e.target.checked })} /> Show in the home page cover fan</label>
      <label className="check"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Visible on the site</label>
      <div className="buttons">
        <button className="btn" onClick={save} disabled={saving || !edit.title.trim()}>{saving ? 'Saving…' : 'Save'}</button>
        <button className="btn secondary" onClick={() => setEdit(null)}>Cancel</button>
      </div>
    </div>
  );

  return (
    <div className="admin-block">
      <button className="btn pink" onClick={() => { setIsNew(true); setEdit({ ...newBook }); }}>+ Add a book</button>
      {books.map((b) => (
        <button key={b.slug} className="panel row-btn" onClick={() => { setIsNew(false); setEdit({ ...b }); }}>
          {b.cover_url ? <img src={b.cover_url} alt="" /> : <span className="row-thumb" />}
          <strong>{b.title}</strong>
          <span className="muted">{b.published ? b.status : 'hidden'}</span>
        </button>
      ))}
    </div>
  );
}

type MessageRow = { id: number; name: string; email: string | null; message: string; handled: boolean; created_at: string };

function MessagesAdmin() {
  const [rows, setRows] = useState<MessageRow[]>([]);
  const [showHandled, setShowHandled] = useState(false);
  const load = useCallback(async () => {
    const { data } = await supabase!.from('contact_messages').select('*').eq('handled', showHandled).order('created_at', { ascending: false }).limit(200);
    setRows((data as MessageRow[]) || []);
  }, [showHandled]);
  useEffect(() => { load(); }, [load]);
  const mark = async (id: number, handled: boolean) => { await supabase!.from('contact_messages').update({ handled }).eq('id', id); load(); };
  const remove = async (id: number) => {
    if (!confirm('Delete this message permanently?')) return;
    await supabase!.from('contact_messages').delete().eq('id', id); load();
  };
  return (
    <div className="admin-block">
      <div className="tabs small">
        <button className={`tab${!showHandled ? ' on' : ''}`} onClick={() => setShowHandled(false)}>new</button>
        <button className={`tab${showHandled ? ' on' : ''}`} onClick={() => setShowHandled(true)}>handled</button>
      </div>
      {rows.length === 0 && <p className="muted">No messages.</p>}
      {rows.map((m) => (
        <div key={m.id} className="panel comment">
          <div className="comment-head">
            <strong>{m.name} {m.email && <a className="muted" href={`mailto:${m.email}`}>{m.email}</a>}</strong>
            <span className="muted">{new Date(m.created_at).toLocaleString()}</span>
          </div>
          <p className="pre">{m.message}</p>
          <div className="buttons">
            {m.email && <a className="btn" href={`mailto:${m.email}?subject=${encodeURIComponent('Re: your message to Jessie Bell')}`}>Reply by email</a>}
            <button className="btn secondary" onClick={() => mark(m.id, !m.handled)}>{m.handled ? 'Mark as new' : 'Mark handled'}</button>
            <button className="btn secondary" onClick={() => remove(m.id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

type LThread = { id: number; title: string; name: string; body: string; status: string; pinned: boolean; report_count: number; created_at: string };
type LReply = { id: number; thread_id: number; name: string; body: string; status: string; report_count: number; created_at: string; lounge_threads?: { title: string } | null };

function LoungeAdmin() {
  const [filter, setFilter] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [threads, setThreads] = useState<LThread[]>([]);
  const [replies, setReplies] = useState<LReply[]>([]);
  const load = useCallback(async () => {
    const [{ data: t }, { data: r }] = await Promise.all([
      supabase!.from('lounge_threads').select('*').eq('status', filter).order('created_at', { ascending: false }).limit(200),
      supabase!.from('lounge_replies').select('*, lounge_threads(title)').eq('status', filter).order('created_at', { ascending: false }).limit(200),
    ]);
    setThreads((t as LThread[]) || []);
    setReplies((r as LReply[]) || []);
  }, [filter]);
  useEffect(() => { load(); }, [load]);
  const upd = async (table: string, id: number, patch: Record<string, unknown>) => { await supabase!.from(table).update(patch).eq('id', id); load(); };
  const del = async (table: string, id: number) => {
    if (!confirm(table === 'lounge_threads' ? 'Delete this topic and all its replies?' : 'Delete this reply?')) return;
    await supabase!.from(table).delete().eq('id', id); load();
  };
  const Actions = ({ table, id, status }: { table: string; id: number; status: string }) => (
    <>
      {status !== 'approved' && <button className="btn" onClick={() => upd(table, id, { status: 'approved' })}>Approve</button>}
      {status !== 'rejected' && <button className="btn secondary" onClick={() => upd(table, id, { status: 'rejected' })}>Reject</button>}
      <button className="btn secondary" onClick={() => del(table, id)}>Delete</button>
    </>
  );
  return (
    <div className="admin-block">
      <div className="tabs small">
        {(['pending', 'approved', 'rejected'] as const).map((f) => (
          <button key={f} className={`tab${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <h3>Topics</h3>
      {threads.length === 0 && <p className="muted">None.</p>}
      {threads.map((t) => (
        <div key={t.id} className="panel comment">
          <div className="comment-head">
            <strong>{t.pinned ? '📌 ' : ''}{t.title} <span className="muted">by {t.name}</span></strong>
            <span className="muted">{new Date(t.created_at).toLocaleString()}{t.report_count ? ` · reported ${t.report_count}x` : ''}</span>
          </div>
          <p className="pre">{t.body}</p>
          <div className="buttons">
            <Actions table="lounge_threads" id={t.id} status={t.status} />
            {t.status === 'approved' && <button className="btn secondary" onClick={() => upd('lounge_threads', t.id, { pinned: !t.pinned })}>{t.pinned ? 'Unpin' : 'Pin'}</button>}
            {t.status === 'approved' && <a className="btn secondary" href={`/living-room/${t.id}`} target="_blank">View</a>}
          </div>
        </div>
      ))}
      <h3>Replies</h3>
      {replies.length === 0 && <p className="muted">None.</p>}
      {replies.map((r) => (
        <div key={r.id} className="panel comment">
          <div className="comment-head">
            <strong>{r.name} <span className="muted">in &ldquo;{r.lounge_threads?.title || 'topic #' + r.thread_id}&rdquo;</span></strong>
            <span className="muted">{new Date(r.created_at).toLocaleString()}{r.report_count ? ` · reported ${r.report_count}x` : ''}</span>
          </div>
          <p className="pre">{r.body}</p>
          <div className="buttons"><Actions table="lounge_replies" id={r.id} status={r.status} /></div>
        </div>
      ))}
    </div>
  );
}
