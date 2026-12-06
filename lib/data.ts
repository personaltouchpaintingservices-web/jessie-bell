import { supabase } from './supabase';
import { books as localBooks, type Book, type BookStatus } from './books';

export type BookRow = {
  slug: string;
  title: string;
  series_label: string;
  status: BookStatus;
  tagline: string;
  blurb: string;
  cover_url: string | null;
  amazon_url: string | null;
  sample_heading: string | null;
  sample_text: string | null;
  sample_after: string | null;
  teasers: { src: string; alt: string }[];
  trailer_url: string | null;
  trailer_poster: string | null;
  featured: boolean;
  sort_order: number;
  published: boolean;
};

export type JournalPost = {
  id: number;
  slug: string;
  title: string;
  body: string;
  cover_url: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
};

export function rowToBook(r: BookRow): Book & { featured: boolean } {
  return {
    slug: r.slug,
    title: r.title,
    series: r.series_label,
    status: r.status,
    tagline: r.tagline,
    blurb: r.blurb.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    cover: r.cover_url || undefined,
    amazonUrl: r.amazon_url || undefined,
    sample: r.sample_text
      ? { heading: r.sample_heading || 'Sample', text: r.sample_text, after: r.sample_after || undefined }
      : undefined,
    teasers: r.teasers?.length ? r.teasers : undefined,
    trailer: r.trailer_url ? { src: r.trailer_url, poster: r.trailer_poster || undefined } : undefined,
    featured: r.featured,
  };
}

// Books come from Supabase. If Supabase is unreachable, the site falls back to
// the copy in lib/books.ts so it never goes blank.
export async function getBooks(): Promise<(Book & { featured: boolean })[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('books')
      .select('*')
      .eq('published', true)
      .order('sort_order', { ascending: true });
    if (!error && data && data.length) return (data as BookRow[]).map(rowToBook);
  }
  const featured = ['the-power-dynamic', 'the-house-next-door', 'the-audit'];
  return localBooks.map((b) => ({ ...b, featured: featured.includes(b.slug) }));
}

export async function getBookBySlug(slug: string) {
  return (await getBooks()).find((b) => b.slug === slug);
}

export async function getPosts(limit?: number): Promise<JournalPost[]> {
  if (!supabase) return [];
  let q = supabase
    .from('journal_posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false });
  if (limit) q = q.limit(limit);
  const { data } = await q;
  return (data as JournalPost[]) || [];
}

export async function getPost(slug: string): Promise<JournalPost | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from('journal_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle();
  return (data as JournalPost) || null;
}

export function galleryFrom(books: Book[]) {
  return books.flatMap((b) =>
    (b.teasers || []).map((t) => ({
      src: t.src,
      alt: t.alt,
      caption: `${b.title} · illustrated teaser`,
      wide: (b.teasers || []).length === 1,
    }))
  );
}

export function formatDate(iso: string | null) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
