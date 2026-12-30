import './globals.css';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/cinzel/400.css';
import '@fontsource/cinzel/700.css';
import '@fontsource/great-vibes/400.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import AgeGate from './components/AgeGate';
import Newsletter from './components/Newsletter';
import { AUTHOR_AMAZON_URL } from '@/lib/books';

export const metadata: Metadata = {
  metadataBase: new URL('https://jessie-bell.vercel.app'),
  verification: { google: '6XPYe1cpOGLAg3pHdDh4rNDy04o3HfueQmsyhbd_1DE' },
  title: { default: 'Jessie Bell | Power Dynamics', template: '%s | Jessie Bell' },
  description:
    'The world of Jessie Bell: Power Dynamics, a series of adult fiction where quiet lives meet unexpected temptations. Books, illustrated previews, and samples.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AgeGate />
        <header className="site">
          <nav>
            <a className="logo" href="/">JESSIE BELL</a>
            <div className="navlinks">
              <a href="/about">About</a>
              <a href="/#library">Books</a>
              <a href="/#samples">Samples</a>
              <a href="/gallery">Gallery</a>
              <a href="/living-room">Living Room</a>
              <a href="/journal">Journal</a>
              <a href="/support" className="donate-nav">&hearts; Support</a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <Newsletter />
        <footer className="site">
          &copy; {new Date().getFullYear()} Jessie Bell &middot; Fiction for adults 18+ &middot;{' '}
          <a href={AUTHOR_AMAZON_URL} target="_blank" rel="noopener noreferrer">Jessie Bell on Amazon</a> &middot;{' '}
          <a href="/support">Support Jessie</a> &middot;{' '}
          <a href="/living-room">The Living Room</a> &middot;{' '}
          <a href="/contact">Contact</a>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
