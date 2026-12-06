import type { Metadata } from 'next';
import Link from 'next/link';
import { getBooks } from '@/lib/data';
import Gallery from '../components/Gallery';
import Trailer from '../components/Trailer';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Trailers and illustrated teaser comics from the Power Dynamics series by Jessie Bell.',
};

export const revalidate = 60;

export default async function GalleryPage() {
  const books = (await getBooks()).filter((b) => b.teasers?.length || b.trailer);
  return (
    <section>
      <div className="eyebrow">From page to panel</div>
      <h2>The illustrated gallery</h2>
      <p>Trailers and teaser comics from across the Power Dynamics series. Tap any page to enlarge it.</p>
      <nav className="gallery-index">
        {books.map((b) => (
          <a key={b.slug} href={`#${b.slug}`}>{b.title}</a>
        ))}
      </nav>
      {books.map((b) => (
        <div key={b.slug} id={b.slug} className="gallery-book">
          <div className="head">
            <h3>{b.title}</h3>
            <Link className="btn secondary" href={`/books/${b.slug}`}>Go to the book</Link>
          </div>
          {b.trailer && <Trailer src={b.trailer.src} poster={b.trailer.poster} title={`${b.title} trailer`} />}
          {b.teasers && (
            <Gallery items={b.teasers.map((t) => ({ ...t, wide: b.teasers!.length === 1 }))} />
          )}
        </div>
      ))}
    </section>
  );
}
