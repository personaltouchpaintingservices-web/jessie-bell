import type { Metadata } from 'next';
import Link from 'next/link';
import { DONATE_URL } from '@/lib/books';

export const metadata: Metadata = {
  title: 'Support Jessie',
  description: 'Support Jessie Bell and help fund new stories and illustrated comics.',
};

export default function SupportPage() {
  return (
    <section>
      <div className="eyebrow">Support independent fiction</div>
      <h2>Help Jessie create more</h2>
      <div className="support-feature">
        <div>
          <h3>Love the stories? Support their creator.</h3>
          <p>
            Your voluntary support helps Jessie Bell keep writing new stories, developing illustrated
            comics, and building this growing fictional universe. No subscription, no newsletter, and no
            exclusive rewards promised.
          </p>
          <div className="buttons">
            {DONATE_URL ? (
              <a className="btn pink" href={DONATE_URL} target="_blank" rel="noopener noreferrer">
                &hearts; Leave a tip
              </a>
            ) : (
              <span className="btn secondary" aria-disabled="true">Tips open soon</span>
            )}
            <Link className="btn secondary" href="/#library">Browse the books</Link>
          </div>
          <p className="muted" style={{ marginTop: 16 }}>
            The best free way to support Jessie: read the books and leave an honest review on Amazon.
          </p>
        </div>
        <div className="support-symbol" aria-hidden="true">&hearts;</div>
      </div>
    </section>
  );
}
