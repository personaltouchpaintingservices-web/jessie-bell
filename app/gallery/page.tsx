import type { Metadata } from 'next';
import { galleryItems } from '@/lib/books';
import Gallery from '../components/Gallery';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Illustrated teaser pages from the Power Dynamics series by Jessie Bell.',
};

export default function GalleryPage() {
  return (
    <section>
      <div className="eyebrow">From page to panel</div>
      <h2>The illustrated gallery</h2>
      <p>Teaser pages, artwork, and previews from across the Power Dynamics series. Tap any page to enlarge it.</p>
      <Gallery items={galleryItems()} />
    </section>
  );
}
