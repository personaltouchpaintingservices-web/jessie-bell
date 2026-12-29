import type { MetadataRoute } from 'next';
import { getBooks, getPosts } from '../lib/data';

// Rebuild the sitemap at most once an hour, so new books and journal posts
// show up without a redeploy.
export const revalidate = 3600;

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://jessie-bell.vercel.app').replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE}/gallery`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/journal`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/living-room`, lastModified: now, changeFrequency: 'daily', priority: 0.4 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const books = await getBooks();
  const bookPages: MetadataRoute.Sitemap = books.map((b) => ({
    url: `${SITE}/books/${b.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: b.featured ? 0.9 : 0.8,
  }));

  const posts = await getPosts();
  const postPages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/journal/${p.slug}`,
    lastModified: new Date(p.published_at || p.created_at),
    changeFrequency: 'monthly',
    priority: 0.5,
  }));

  return [...pages, ...bookPages, ...postPages];
}
