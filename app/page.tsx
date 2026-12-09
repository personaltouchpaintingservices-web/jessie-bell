import Link from 'next/link';
import { AUTHOR_AMAZON_URL, STATUS_LABEL } from '@/lib/books';
import { formatDate, galleryFrom, getBooks, getPosts } from '@/lib/data';
import BookCover from './components/BookCover';
import Gallery from './components/Gallery';
import Trailer from './components/Trailer';

export const revalidate = 60;

export default async function Home() {
  const [books, posts] = await Promise.all([getBooks(), getPosts(3)]);
  const withCovers = books.filter((b) => b.featured && b.cover).slice(0, 3);
  const withSamples = books.filter((b) => b.sample);
  const samples = withSamples.slice(0, 2);
  const extraSample = withSamples[2];
  const gallery = galleryFrom(books).slice(0, 4);
  const trailers = books.filter((b) => b.trailer).slice(0, 4);

  return (
    <>
      <section className="hero" id="home">
        <div>
          <div className="eyebrow">Author of Power Dynamics</div>
          <h1>
            Desire.
            <br />
            <span className="script">Temptation.</span>
            <br />
            Power.
          </h1>
          <p>
            Welcome to the world of Jessie Bell, where quiet lives meet unexpected temptations and every
            decision has a consequence. Explore the stories, AI-illustrated teaser comics and trailers, and
            find your next read.
          </p>
          <div className="buttons">
            <a className="btn" href="#library">Explore the books</a>
            <a className="btn secondary" href="#samples">Read a sample</a>
            <Link className="btn secondary" href="/support">&hearts; Support Jessie</Link>
          </div>
          <p className="muted" style={{ marginTop: 22 }}>Adult fiction &middot; 18+ &middot; No newsletter required</p>
        </div>
        <div className="cover-fan">
          {withCovers.map((b) => (
            <Link key={b.slug} href={`/books/${b.slug}`}>
              <img src={b.cover} alt={`${b.title} cover`} />
            </Link>
          ))}
        </div>
      </section>

      <div className="divider" />
      <section id="library">
        <div className="head">
          <div>
            <div className="eyebrow">The bookshelf</div>
            <h2>Stories from <em>Power Dynamics</em></h2>
          </div>
          <div style={{ maxWidth: 350 }}>
            <p>Each book has its own page with illustrated extras, a sample, and where to read it.</p>
            <a className="btn secondary" href={AUTHOR_AMAZON_URL} target="_blank" rel="noopener noreferrer">
              All books on Amazon
            </a>
          </div>
        </div>
        <div className="grid">
          {books.map((b) => (
            <article className="book" key={b.slug}>
              <Link className="thumb" href={`/books/${b.slug}`}>
                <BookCover book={b} />
              </Link>
              <div className="content">
                <div className={`label${b.status === 'soon' ? ' soon' : ''}`}>{STATUS_LABEL[b.status]}</div>
                <h3><Link href={`/books/${b.slug}`}>{b.title}</Link></h3>
                <p>{b.tagline}</p>
                <div className="actions">
                  <Link href={`/books/${b.slug}`}>
                    {b.sample ? 'Read sample' : b.teasers ? 'View teaser' : 'Learn more'}
                  </Link>
                  {b.amazonUrl && (
                    <a href={b.amazonUrl} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="divider" />
      <section id="samples">
        <div className="eyebrow">A taste of the stories</div>
        <h2>Read before you buy</h2>
        <div className="excerpts">
          {samples.map((b) => (
            <div className="panel" key={b.slug}>
              <div className="eyebrow">{b.title} &middot; Opening excerpt</div>
              <h3>{b.sample!.heading}</h3>
              <p className="quote">&ldquo;{b.sample!.text}&rdquo;</p>
              {b.sample!.after && <p>{b.sample!.after}</p>}
              <Link className="btn secondary" href={`/books/${b.slug}`}>Go to the book</Link>
            </div>
          ))}
        </div>
        {extraSample?.sample && (
          <div className="panel" style={{ marginTop: 22 }}>
            <div className="eyebrow">{extraSample.title} &middot; {STATUS_LABEL[extraSample.status]}</div>
            <h3>{extraSample.sample.heading}</h3>
            <p>{extraSample.sample.text}</p>
            <Link className="btn secondary" href={`/books/${extraSample.slug}`}>Go to the book</Link>
          </div>
        )}
      </section>

      {trailers.length > 0 && (
        <>
          <div className="divider" />
          <section id="trailers">
            <div className="eyebrow">Now playing</div>
            <h2>Watch the trailers</h2>
            <div className="trailers">
              {trailers.map((b) => (
                <div key={b.slug}>
                  <Trailer src={b.trailer!.src} poster={b.trailer!.poster} title={`${b.title} trailer`} />
                  <Link className="trailer-caption" href={`/books/${b.slug}`}>{b.title} &rarr;</Link>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <div className="divider" />
      <section id="gallery">
        <div className="head">
          <div>
            <div className="eyebrow">From page to panel</div>
            <h2>The illustrated gallery</h2>
          </div>
          <Link className="btn secondary" href="/gallery">See the full gallery</Link>
        </div>
        <Gallery items={gallery} />
      </section>

      <div className="divider" />
      <section id="journal">
        <div className="head">
          <div>
            <div className="eyebrow">From behind the pages</div>
            <h2>Jessie&rsquo;s Journal</h2>
          </div>
          {posts.length > 0 && <Link className="btn secondary" href="/journal">All journal entries</Link>}
        </div>
        {posts.length === 0 ? (
          <div className="panel">
            <h3>Notes from the writer</h3>
            <p>
              A home for upcoming story ideas, creative experiments, behind-the-scenes reflections, and
              occasional glimpses into Jessie&rsquo;s life. New entries will appear here soon.
            </p>
            <p className="muted">No mailing list. Just new posts to read whenever you visit.</p>
          </div>
        ) : (
          <div className="posts">
            {posts.map((p) => (
              <Link className="panel post-card" key={p.id} href={`/journal/${p.slug}`}>
                {p.cover_url && <img src={p.cover_url} alt="" />}
                <div className="eyebrow">{formatDate(p.published_at)}</div>
                <h3>{p.title}</h3>
                <p>{p.body.slice(0, 160)}{p.body.length > 160 ? '\u2026' : ''}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="divider" />
      <section id="community">
        <div className="lr-feature">
          <a className="lr-feature-photo" href="/living-room">
            <img src="/images/jessie-living-room.jpg" alt="Jessie Bell taking a mirror selfie in her room" loading="lazy" />
          </a>
          <div className="lr-feature-copy">
            <div className="eyebrow">Your voice matters</div>
            <div className="lr-script">Come sit with me&hellip;</div>
            <h2>The Living Room</h2>
            <p>
              My cosy little corner for readers. Talk about the stories and the characters, tell me what you
              want next, or just say hi. Adults only, friendly, and I read every post.
            </p>
            <div className="buttons">
              <a className="btn" href="/living-room">Pull up a seat</a>
              <a className="btn secondary" href="/contact">Write to me privately</a>
            </div>
            <p className="muted lr-note">Every book also has its own discussion at the bottom of its page.</p>
          </div>
        </div>
      </section>

      <div className="divider" />
      <section id="support">
        <div className="eyebrow">Support Jessie</div>
        <h2>Help me become Jessie Bell</h2>
        <div className="support-feature">
          <div>
            <h3>Jessie started as a pen name. Now she&rsquo;s who I want to become.</h3>
            <p>
              I create these stories, comics and trailers with the help of AI, and every creative decision is
              mine. Your support helps bring Jessie into real life, and with enough of it, makes this my
              full-time work.
            </p>
            <div className="buttons">
              <Link className="btn pink" href="/support">&hearts; Support Jessie</Link>
              <Link className="btn secondary" href="/about">Meet Jessie</Link>
            </div>
          </div>
          <div className="support-symbol" aria-hidden="true">&hearts;</div>
        </div>
      </section>
    </>
  );
}
