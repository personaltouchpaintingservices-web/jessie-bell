import Link from 'next/link';

export default function NotFound() {
  return (
    <section style={{ textAlign: 'center', minHeight: '50vh' }}>
      <div className="eyebrow">Page not found</div>
      <h2>This page has gone quiet.</h2>
      <Link className="btn" href="/">Back home</Link>
    </section>
  );
}
