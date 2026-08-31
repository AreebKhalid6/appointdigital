# Appoint Digital — Website

Next.js 15 (App Router) marketing site built from the Appoint Digital home-page design.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Stack

| Concern    | Choice |
|------------|--------|
| Framework  | Next.js 15.5 · App Router · React 19 |
| Language   | TypeScript (strict) |
| Styling    | Tailwind CSS v4 — theme tokens in `app/globals.css` under `@theme` |
| Animation  | Framer Motion (scroll reveals, hero float, portfolio filtering) |
| Icons      | lucide-react |
| Fonts      | Plus Jakarta Sans via `next/font` |

## Structure

```
app/
  layout.tsx          Root shell — metadata, fonts, header/footer/rail
  page.tsx            Home page — composes the 9 sections
  globals.css         Design tokens + utilities (.text-gradient, .card-light …)
components/
  layout/             Header (mega-menu + mobile drawer), Footer, FloatingRail, Logo
  sections/           Hero, QuoteForm, TrustBar, Services, Work, WhyUs,
                      Pricing, Testimonials, Blog, CtaBanner
  ui/                 Button, Container, SectionHeading, Reveal, Icon
lib/
  site.ts             ALL copy lives here — edit text without touching components
  utils.ts            cn() className joiner
public/images/        logo · hero-3d · mascot · design-reference
```

## Layout width

The site runs **full-bleed** — there is no max-width clamp. `components/ui/Container.tsx`
supplies only the responsive side gutters, so sections stretch to the viewport:

| Breakpoint | Side gutter |
|------------|-------------|
| base       | `20px` |
| `sm` 640   | `32px` |
| `lg` 1024  | `48px` |
| `xl` 1280  | `64px` |
| `2xl` 1536 | `96px` |

To go back to a centred fixed-width site, add `mx-auto max-w-[1280px]` to that
one component — every section follows automatically.

## Editing content

Every headline, price, service, testimonial and nav link is in **`lib/site.ts`**.
Change copy there and it propagates through the components — no JSX edits needed.

Icons are referenced by their Lucide name as a string (e.g. `"ShoppingCart"`),
resolved at render by `components/ui/Icon.tsx`.

## Design tokens

Defined once in `app/globals.css`:

- Brand: `brand-purple` `brand-violet` `brand-indigo` `brand-blue` `brand-cyan` `brand-magenta`
- Dark sections: `ink-950` → `ink-600`
- Light sections: `mist-50` → `mist-300`, `slate-heading`, `slate-body`

Use them as normal Tailwind classes: `bg-ink-950`, `text-slate-body`, etc.

## Assets

`public/images/logo.png` and the hero artwork were delivered on solid black.
They have been alpha-keyed (black → transparent) so they sit cleanly on any
dark background. The originals remain untouched in `image/`.

### Animated hero

The hero uses the supplied `hero.mp4` — 1280×720, 8s, a full 360° rotation of
the AD mark on its podium.

- `public/videos/hero.mp4` — the clip
- `public/images/hero-poster.jpg` — frame grabbed at t=2.0s, used as the
  `poster` and as the reduced-motion still

Three things in `Hero.tsx` are load-bearing:

1. **Feathered mask.** The artwork's glow and podium run right to the clip's
   frame edges, so a plain `<video>` shows as a hard-edged rectangle against
   the dark section. `HERO_MASK` fades it to fully transparent *inside* the
   element bounds, so its own edge never paints. Adjust that one constant to
   change how tightly the artwork is vignetted.
2. **No blend mode, no transform on the wrapper.** The clip's background is
   already black, matching the section, so `mix-blend-mode` is unnecessary —
   and both `transform` and `mask-image` create stacking contexts that would
   break it anyway.
3. **Desktop-only mount.** The artwork column is `hidden lg:block`, but a
   `display:none` video still downloads. A `matchMedia("(min-width: 1024px)")`
   check keeps phones from fetching the 1.9 MB clip.

`prefers-reduced-motion` swaps the video for the poster still.

### Hero stat icons

The supplied icons, named after the stat each one belongs to. Pairing comes
from those filenames — not from guesswork.

| Source (`image/hero iconns/`) | Served as | Stat |
|---|---|---|
| `100+ Projects Delivered.svg` — people group | `icons/projects.svg` | 100+ Projects Delivered |
| `98% Client Satisfaction.svg` — certified badge | `icons/clients.svg` | 98% Client Satisfaction |
| `5.0 Rated on Google.svg` — star | `icons/rating.svg` | 5.0 Rated on Google |
| `24/7 Support Available.svg` — clock | `icons/support.svg` | 24/7 Support Available |

They carry their own brand gradients, so they render via plain `<img>` rather
than `next/image` — Next's optimizer rejects SVG by default, and these need no
optimizing.

**Note on that last filename:** a `/` can't appear in a filename, so
`24/7 Support Available.svg` exists on disk as a folder `24/` containing
`7 Support Available.svg`. Quote the path or it will look like a missing file.

To change an icon, drop a replacement into `image/hero iconns/` and copy it
over the matching file in `public/images/icons/` — the four served filenames
(`projects` · `clients` · `rating` · `support`) are what `lib/site.ts`
references, so nothing in the code needs touching.

## What still needs real content

These are placeholders, deliberately marked in the code:

1. **Portfolio thumbnails** (`components/sections/Work.tsx`) — CSS gradients
   stand in for project screenshots. Drop real images in `public/images/work/`
   and swap the gradient `div` for `next/image`.
2. **Blog cover images** (`components/sections/Blog.tsx`) — same pattern,
   `public/images/blog/`.
3. **Client logos** (`components/sections/TrustBar.tsx`) — currently styled text.
   Replace with SVG/PNG logo files.
4. **Testimonial avatars** — currently initials in a gradient circle.
5. **Form submission** — `QuoteForm.tsx` and `CtaBanner.tsx` simulate a POST.
   Point them at your CRM / email endpoint (a Next route handler under
   `app/api/` is the natural place).
6. **Inner pages** — every nav link routes to a path that does not exist yet
   (`/services`, `/packages`, `/our-work`, `/about`, `/blog`, `/contact`).
   Only the home page is built.
