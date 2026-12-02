import type { Metadata } from 'next';
import { galleryFrom, getBooks } from '@/lib/data';
import Gallery from '../components/Gallery';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Illustrated teaser pages from the Power Dynamics series by Jessie Bell.',
};

export const revalidate = 60;

export default async function GalleryPage() {
  const items = galleryFrom(await getBooks());
  return (
    <section>
      <div className="eyebrow">From page to panel</div>
      <h2>The illustrated gallery</h2>
      <p>Teaser pages, artwork, and previews from across the Power Dynamics series. Tap any page to enlarge it.</p>
      <Gallery items={items} />
    </section>
  );
}
