import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Meet Jessie',
  description: 'Who Jessie Bell is, and how the Power Dynamics stories, comics and trailers are made with AI.',
};

export default function AboutPage() {
  return (
    <>
      <section className="article">
        <div className="eyebrow">Meet Jessie</div>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 68px)' }}>
          Hi, I&rsquo;m <span className="script">Jessie Bell</span>
        </h1>
        <p>
          Jessie Bell is a pen name and a creative persona: the voice behind <em>Power Dynamics</em>, a series
          of steamy stories where quiet lives meet unexpected temptations, and nobody walks away the same.
        </p>
        <p>
          My stories explore feminization and transformation, dominant alpha men, interracial relationships,
          cheating spouses and cuckoldry: husbands, wives and partners discovering desires they never saw
          coming. All characters are fictional adults.
        </p>
      </section>

      <div className="divider" />
      <section className="article">
        <div className="eyebrow">How these stories are made</div>
        <h2>Imagination first. AI is my brush.</h2>
        <p>
          Every book, comic and trailer here is built with the help of AI, and I&rsquo;d rather tell you that up
          front than pretend otherwise. The ideas, the characters, the story arcs and every creative decision are
          mine. I direct the AI, then shape, rewrite and refine what comes back until the story is what I
          imagined. The illustrations are AI-generated from my direction, and carefully chosen, tuned and laid
          out into comics.
        </p>
        <p>
          I believe this is a new kind of authorship, where imagination and ambition lead and the tools follow.
        </p>
      </section>

      <div className="divider" />
      <section className="article">
        <div className="eyebrow">Becoming Jessie</div>
        <h2>From pen name to real life</h2>
        <p>
          Jessie started as a name on a cover. Now she&rsquo;s who I want to become, and I&rsquo;m sharing that
          journey with the people who love these stories.
        </p>
        <div className="buttons" style={{ marginTop: 22 }}>
          <Link className="btn pink" href="/support">&hearts; Help me become Jessie</Link>
          <Link className="btn secondary" href="/#library">Explore the books</Link>
        </div>
      </section>
    </>
  );
}
