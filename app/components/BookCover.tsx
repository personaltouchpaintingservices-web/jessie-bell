import type { Book } from '@/lib/books';

export default function BookCover({ book }: { book: Book }) {
  if (book.cover) {
    return <img src={book.cover} alt={`${book.title} cover`} />;
  }
  return (
    <div className="placeholder-cover" aria-label={`${book.title} (cover coming soon)`}>
      <span className="pc-series">POWER DYNAMICS</span>
      <span className="pc-title">{book.title}</span>
      <span className="pc-note">Cover coming soon</span>
    </div>
  );
}
