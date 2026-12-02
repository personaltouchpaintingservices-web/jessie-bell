import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AUTHOR_AMAZON_URL, books, getBook, STATUS_LABEL } from '@/lib/books';
import BookCover from '@/app/components/BookCover';
import Gallery from '@/app/components/Gallery';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return books.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = getBook((await params).slug);
  if (!book) return {};
  return {
    title: `Power Dynamics: ${book.title}`,
    description: book.tagline,
    openGraph: book.cover ? { images: [book.cover] } : undefined,
  };
}

export default async function BookPage({ params }: Props) {
  const book = getBook((await params).slug);
  if (!book) notFound();

  return (
    <>
      <section>
        <Link className="back" href="/#library">&larr; All books</Link>
        <div className="book-hero" style={{ marginTop: 26 }}>
          <div className="cover"><BookCover book={book} /></div>
          <div>
            <div className={`label${book.status === 'soon' ? ' soon' : ''}`}>{STATUS_LABEL[book.status]}</div>
            <div className="eyebrow">{book.series}</div>
            <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>
              <span className="script">{book.title}</span>
            </h1>
            {book.blurb.map((p, i) => (
              <p key={i} className={i === 0 ? 'lead' : undefined}>{p}</p>
            ))}
            <div className="buttons" style={{ marginTop: 24 }}>
              {book.amazonUrl ? (
                <a className="btn" href={book.amazonUrl} target="_blank" rel="noopener noreferrer">
                  Read it on Amazon
                </a>
              ) : book.status === 'soon' ? (
                <span className="btn secondary" aria-disabled="true">Coming soon</span>
              ) : (
                <a className="btn" href={AUTHOR_AMAZON_URL} target="_blank" rel="noopener noreferrer">
                  Find it on Amazon
                </a>
              )}
              <Link className="btn secondary" href="/support">&hearts; Support Jessie</Link>
            </div>
          </div>
        </div>
      </section>

      {book.sample && (
        <>
          <div className="divider" />
          <section>
            <div className="eyebrow">Sample</div>
            <div className="panel">
              <h3>{book.sample.heading}</h3>
              <p className="quote">{book.sample.text}</p>
              {book.sample.after && <p>{book.sample.after}</p>}
            </div>
          </section>
        </>
      )}

      {book.teasers && (
        <>
          <div className="divider" />
          <section>
            <div className="eyebrow">Illustrated teaser</div>
            <h2>From page to panel</h2>
            <Gallery items={book.teasers.map((t) => ({ ...t, wide: book.teasers!.length === 1 }))} />
          </section>
        </>
      )}

      <div className="divider" />
      <section>
        <div className="panel">
          <div className="eyebrow">Reader discussion</div>
          <h3>Comments are coming soon</h3>
          <p>A moderated space to talk about {book.title} will open here.</p>
        </div>
      </section>
    </>
  );
}
