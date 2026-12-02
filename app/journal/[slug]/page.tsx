import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { formatDate, getPost } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return post ? { title: post.title, description: post.body.slice(0, 150) } : {};
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  return (
    <section className="article">
      <Link className="back" href="/journal">&larr; Journal</Link>
      <div className="eyebrow" style={{ marginTop: 26 }}>{formatDate(post.published_at)}</div>
      <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}>{post.title}</h1>
      {post.cover_url && <img className="article-cover" src={post.cover_url} alt="" />}
      {post.body.split(/\n\s*\n/).map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </section>
  );
}
