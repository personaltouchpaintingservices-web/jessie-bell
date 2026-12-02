'use client';

import { useState } from 'react';

export type GalleryItem = { src: string; alt: string; caption?: string; wide?: boolean };

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      <div className="gallery">
        {items.map((it) => (
          <figure key={it.src} className={it.wide ? 'wide' : undefined}>
            <img src={it.src} alt={it.alt} loading="lazy" onClick={() => setOpen(it.src)} />
            {it.caption && <figcaption>{it.caption}</figcaption>}
          </figure>
        ))}
      </div>
      {open && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-label="Enlarged image">
          <img src={open} alt="" />
        </div>
      )}
    </>
  );
}
