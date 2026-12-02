# Jessie Bell — author website

The home of the **Power Dynamics** series. Built the same way as Joe's Book:
Next.js on Vercel, with Supabase for data (from Step 4 onwards), deployed
automatically from GitHub.

## Pages

| Page | What it is |
|---|---|
| `/` | Home: hero, bookshelf, samples, gallery preview, journal, community, support |
| `/books/[slug]` | One page per book: cover, blurb, Amazon button, sample, illustrated teaser |
| `/gallery` | All teaser pages; tap to enlarge |
| `/journal` | Jessie's Journal (posts written at /admin) |
| `/admin` | Private: sign in to manage comments, journal and books |
| `/support` | Tips / donations (button appears once `NEXT_PUBLIC_DONATE_URL` is set) |

Every page sits behind an 18+ confirmation that's remembered per browser.

## Editing books (for now)

All book info lives in `lib/books.ts`: title, status (`new`, `out`, `soon`,
`teaser`), blurb, sample, cover, Amazon link, teaser images. A book with no
`cover` shows a styled "cover coming soon" placeholder; a book with no
`amazonUrl` shows "Amazon link coming soon".

Images go in `public/images/`.

In Step 4 this moves into Supabase so books, journal posts and comments can
be managed without editing code.

## Environment variables (Vercel → Settings → Environment Variables)

`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are already set in Vercel.
Optional: `NEXT_PUBLIC_DONATE_URL`. See `.env.local.example`.

## Local development

```
npm install
npm run dev
```
