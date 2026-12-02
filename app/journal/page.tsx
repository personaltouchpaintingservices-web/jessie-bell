import type { Metadata } from 'next';
import Link from 'next/link';
import { formatDate, getPosts } from '@/lib/data';

export const revalidate = 60;
export const metadata: Metadata = { title: 'Journal', description: 'Notes from Jessie Bell, behind the pages of Power Dynamics.' };

export default async function JournalPage() {
  const posts = await getPosts();
  return (
    <section>
      <div className="eyebrow">From behind the pages</div>
      <h2>Jessie&rsquo;s Journal</h2>
      {posts.length === 0 ? (
        <div className="panel"><p>New entries will appear here soon.</p></div>
      ) : (
        <div className="posts">
          {posts.map((p) => (
            <Link className="panel post-card" key={p.id} href={`/journal/${p.slug}`}>
              {p.cover_url && <img src={p.cover_url} alt="" />}
              <div className="eyebrow">{formatDate(p.published_at)}</div>
              <h3>{p.title}</h3>
              <p>{p.body.slice(0, 200)}{p.body.length > 200 ? '…' : ''}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
