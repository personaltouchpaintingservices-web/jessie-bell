import type { Metadata } from 'next';
import Link from 'next/link';
import { DONATE_URL } from '@/lib/books';

export const metadata: Metadata = {
  title: 'Support Jessie',
  description: 'Help the creator behind Jessie Bell bring her to life: new stories, comics, trailers and more.',
};

const FUNDS = [
  ['Wardrobe & lingerie', 'The looks that bring Jessie off the page.'],
  ['Wigs & makeup', 'Hair, makeup and the finishing touches.'],
  ['Gym membership', 'Training and taking care of myself.'],
  ['Lighting & cameras', 'The gear to create photos, video and streams properly.'],
  ['Hotel rooms for shoots', 'Safe, private locations away from home.'],
  ['More stories', 'Time and tools for new books, comics and trailers.'],
];

export default function SupportPage() {
  return (
    <>
      <section className="support-hero">
        <div className="eyebrow">Support Jessie</div>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}>
          Help me become <span className="script">Jessie Bell</span>
        </h1>
        <p className="lead">
          Jessie Bell started as a pen name: the voice behind <em>Power Dynamics</em>, stories I create with
          the help of AI, directing every character, twist and image. But Jessie has become more than a name.
          She&rsquo;s who I want to be.
        </p>
        <p>
          The stories are free to explore here. Your support helps me take the next step and bring Jessie
          into real life. With enough support, Jessie becomes my full-time work: new stories, new comics, and
          real productions with professional adult performers, shaped by the fans who vote on what happens
          next.
        </p>
        <div className="buttons" style={{ marginTop: 26 }}>
          <a className="btn pink" href={DONATE_URL} target="_blank" rel="noopener noreferrer">
            &hearts; Tip or join me on SubscribeStar
          </a>
          <Link className="btn secondary" href="/about">Meet Jessie</Link>
        </div>
      </section>

      <div className="divider" />
      <section>
        <div className="eyebrow">Where your support goes</div>
        <h2>What it helps pay for</h2>
        <div className="funds">
          {FUNDS.map(([t, d]) => (
            <div className="panel fund" key={t}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
        <p className="muted" style={{ marginTop: 18 }}>
          This is how I plan to use support; I decide each purchase myself.
        </p>
      </section>

      <div className="divider" />
      <section>
        <div className="support-feature">
          <div>
            <h3>Every tip, gift and membership helps.</h3>
            <p>
              On SubscribeStar you can send a one-time tip or become a member for early access to comics
              and trailers, exclusive pages, behind-the-scenes, a vote on what happens next, and my personal
              journey of becoming Jessie for real. Thank you for being part of the story.
            </p>
            <div className="buttons">
              <a className="btn pink" href={DONATE_URL} target="_blank" rel="noopener noreferrer">
                &hearts; Support on SubscribeStar
              </a>
              <Link className="btn secondary" href="/#library">Browse the books</Link>
            </div>
            <p className="muted" style={{ marginTop: 18 }}>
              Adults 18+ only. Tips are voluntary gifts: they don&rsquo;t buy any specific content, personal
              meeting or service. The best free way to help: read the books and leave an honest review.
            </p>
          </div>
          <div className="support-symbol" aria-hidden="true">&hearts;</div>
        </div>
      </section>
    </>
  );
}
