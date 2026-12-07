// Book content now lives in Supabase (edit it at /admin). This file is the
// fallback copy the site uses only if Supabase can't be reached.

export type BookStatus = 'new' | 'out' | 'soon' | 'series';

export type Book = {
  slug: string;
  title: string;
  series: string;
  status: BookStatus;
  tagline: string;
  blurb: string[];
  cover?: string; // path under /public
  amazonUrl?: string;
  sample?: { heading: string; text: string; after?: string };
  teasers?: { src: string; alt: string }[];
  trailer?: { src: string; poster?: string };
};

export const STATUS_LABEL: Record<BookStatus, string> = {
  new: 'New release',
  out: 'Out now',
  soon: 'Coming soon',
  series: 'Power Dynamics',
};

export const books: Book[] = [
  {
    slug: 'the-stream',
    title: 'The Stream',
    series: 'Power Dynamics',
    status: 'new',
    tagline: 'A private hobby goes viral, and a mysterious admirer begins changing the rules.',
    blurb: [
      'A private hobby goes viral, and a mysterious admirer begins changing the rules.',
      'Martin Kessler’s quiet life is about to become a lot less private.',
    ],
    sample: {
      heading: 'New in Town',
      text: 'Martin Kessler had read somewhere that it takes two hundred hours of time together to turn a stranger into a close friend. He’d done the math. At the rate he was going, he would have his first friend in this town sometime in 2031.',
      after: 'Martin’s quiet life is about to become a lot less private.',
    },
  },
  {
    slug: 'the-power-dynamic',
    title: 'The Power Dynamic',
    series: 'Power Dynamics · Book One · The Jackson Power Series',
    status: 'series',
    tagline: 'Book One of Power Dynamics, where the Jackson Power series begins.',
    blurb: ['Book One of Power Dynamics, where the Jackson Power series begins.'],
    cover: '/images/cover-the-power-dynamic.jpg',
  },
  {
    slug: 'the-house-next-door',
    title: 'The House Next Door',
    series: 'Power Dynamics · Book Two',
    status: 'out',
    tagline: "A quiet couple's suburban life changes when an extraordinary neighbor moves in.",
    blurb: [
      "A quiet couple's suburban life changes when an extraordinary neighbor moves in.",
      'The neighborhood wasn’t going to stay quiet.',
    ],
    cover: '/images/cover-house-next-door.jpg',
    amazonUrl: 'https://www.amazon.com/dp/B0HPBQNGV9',
    sample: {
      heading: 'A new arrival',
      text: 'The low, throaty roar of an engine broke the stillness of the street, and Sam and Sally watched through the sheer living room curtains as a matte-black SUV pulled into the driveway next door.',
      after: 'The quiet neighborhood wasn’t going to stay quiet.',
    },
  },
  {
    slug: 'the-inner-circle',
    title: 'The Inner Circle',
    series: 'Power Dynamics · Book Three',
    status: 'series',
    tagline: 'Book Three of the Power Dynamics series.',
    blurb: ['Book Three of the Power Dynamics series.'],
    cover: '/images/cover-the-inner-circle.jpg',
  },
  {
    slug: 'the-prescription',
    title: 'The Prescription',
    series: 'Power Dynamics · Book Four',
    status: 'series',
    tagline: 'Book Four of the Power Dynamics series.',
    blurb: ['Book Four of the Power Dynamics series.'],
    cover: '/images/cover-the-prescription.jpg',
  },
  {
    slug: 'the-vote',
    title: 'The Vote',
    series: 'Power Dynamics',
    status: 'series',
    cover: '/images/cover-the-vote.jpg',
    tagline: 'A church faces a defining choice, and the people closest to it face their own.',
    blurb: [
      'The rec center at Grace Community Church had been dying for years. Tonight, the congregation would vote.',
      'Caroline Hale was twenty-two, engaged, careful, and very sure nobody ever looked at her twice. Then Jackson Power walked in.',
    ],
    teasers: [
      { src: '/images/vote-teaser-1.jpg', alt: 'The Vote teaser comic, page 1: The Final Meeting' },
      { src: '/images/vote-teaser-2.jpg', alt: 'The Vote teaser comic, page 2: Very Generous' },
      { src: '/images/vote-teaser-3.jpg', alt: 'The Vote teaser comic, page 3: The Window' },
    ],
    trailer: { src: '/videos/trailer-the-vote.mp4', poster: '/videos/trailer-the-vote.jpg' },
  },
  {
    slug: 'the-vote-part-two',
    title: 'The Vote Part Two',
    series: 'Power Dynamics',
    status: 'soon',
    cover: '/images/cover-the-vote-part-two.jpg',
    tagline: 'The vote is over. The consequences are just beginning.',
    blurb: ['The vote is over. The consequences are just beginning.'],
  },
  {
    slug: 'the-audit',
    title: 'The Audit',
    series: 'Power Dynamics',
    status: 'soon',
    tagline:
      'An exacting accountant finds a discrepancy at the Power Center, and a complication she never expected.',
    blurb: [
      'Amanda Majors liked order, routine, and a life with a plan. A loving fiancé. Good friends. A future that finally felt secure. Then her best friend put her name in for the biggest account in town.',
      'The Power Center was more than a client. It was a movement, and the cornerstone of Marcus Reed’s growing vision. But weeks into the audit, the numbers stopped adding up: duplicate invoices, contractors who didn’t exist, and two hundred thousand dollars that led to an empty parking lot.',
      'She found it. He said, “Show me.” And the offer still stands.',
    ],
    cover: '/images/cover-audit.jpg',
    sample: {
      heading: 'A job that changes everything',
      text: 'Amanda Majors comes to the Power Center to examine the books. She discovers a discrepancy no one can explain, and a formidable operations director who wants answers.',
    },
    teasers: [{ src: '/images/audit-teaser.jpg', alt: 'The Audit illustrated teaser, pages 1 to 3' }],
    trailer: { src: '/videos/trailer-the-audit.mp4', poster: '/videos/trailer-the-audit.jpg' },
  },
];

// Covers fanned out in the home page hero
export const FEATURED = ['the-power-dynamic', 'the-house-next-door', 'the-audit'];

export function getBook(slug: string) {
  return books.find((b) => b.slug === slug);
}

// Jessie Bell's Amazon author page (all books)
export const AUTHOR_AMAZON_URL =
  'https://www.amazon.com/stores/Jessie-Bell/author/B0HSPFXPY6/allbooks';

// Jessie's SubscribeStar page (tips + memberships). Linked ONLY from the
// age-gated /support page, so YouTube never links straight to adult content.
export const DONATE_URL = process.env.NEXT_PUBLIC_DONATE_URL || 'https://subscribestar.adult/jessiebell';

export function galleryItems() {
  return books.flatMap((b) =>
    (b.teasers || []).map((t) => ({
      src: t.src,
      alt: t.alt,
      caption: `${b.title} · illustrated teaser`,
      wide: t.src.includes('audit'),
    }))
  );
}
