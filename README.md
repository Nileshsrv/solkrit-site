# Solkrit website
LIVE AT: [https://solkrit.nileshsrv.cv](https://solkrit.nileshsrv.cv))
Marketing site for [solkrit.in](https://www.solkrit.in/). Single page, static output, no backend.

Stack: Vite, React 19, TypeScript (strict), plain CSS with custom properties, GSAP + ScrollTrigger for motion, Three.js for the hero figure only. Fonts are self-hosted (Inter Tight, JetBrains Mono).

## Install and run

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build, prerender into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

`npm run build` does three things:

1. `tsc -b` type-checks the project.
2. `vite build` builds the client bundle into `dist/`.
3. A second SSR build plus `scripts/prerender.mjs` renders the page to HTML and writes it into `dist/index.html`. Visitors and search engines get the full page before any JavaScript runs; React then hydrates it.

## Deploy to Vercel

1. Push the repo to GitHub, GitLab or Bitbucket.
2. In Vercel, choose **Add New > Project** and import the repo.
3. Vercel reads `vercel.json`: framework Vite, build command `npm run build`, output directory `dist`. Nothing else to set.
4. Add the domain `www.solkrit.in` (and redirect `solkrit.in` to it) under **Settings > Domains**.

Or from the command line: `npx vercel` for a preview, `npx vercel --prod` for production.

If the live domain is not `https://www.solkrit.in/`, update it in `index.html` (canonical, Open Graph, JSON-LD), `public/robots.txt`, `public/sitemap.xml` and `meta.url` in `src/content/site.ts`.

## Editing copy

All text lives in **`src/content/site.ts`**. Open it, change the words between the quotes, save. You do not need to touch any component.

- Each section has its own block (`hero`, `stats`, `about`, `engagement`, `capabilities`, `work`, `founder`, `process`, `medios`, `faq`, `contactSection`, `footer`).
- Email, phone and location are in `contact` at the top and are reused everywhere.
- Keep the punctuation of the file intact: quotes around text, commas between items, brackets around lists.
- Stats count up from 0 to `value`. `prefix` and `suffix` are shown as-is (for example `prefix: '<'`, `value: 0.05`, `decimals: 2`, `suffix: ' °C'`).
- Only publish facts that have been verified.

The page `<title>`, meta description and social tags are in `index.html`. The social preview image is `public/og.png` (1200 x 630).

## Disabling the 3D hero

The hero shows a static SVG of the PCB stack first. The Three.js version loads only after the page is idle, and only on screens at least 1024px wide, with WebGL available and without `prefers-reduced-motion`.

To turn it off everywhere, open `src/components/Hero.tsx` and set:

```ts
export const ENABLE_3D_HERO = false;
```

Three.js is then never downloaded. The figure geometry is shared by both versions in `src/lib/pcbStack.ts`.

## Motion

`src/lib/motion.ts` (GSAP) is loaded after first paint and is skipped entirely when the visitor has `prefers-reduced-motion: reduce` set. It adds fade-and-rise on section entry, card border draw-in and the stat count-up, each once. Content is fully visible without it.

## Contact form

The brief builder in `src/components/ContactBrief.tsx` composes an email to `requirements@solkrit.in` with the fields in the body, using a `mailto:` link. Nothing is sent to a server.

To collect submissions with a form service instead:

**Formspree**

1. Create a form at formspree.io and copy its endpoint (`https://formspree.io/f/xxxxxxx`).
2. In `ContactBrief.tsx`, set the form's `action` to that endpoint and `method="POST"`, and remove `encType`.
3. In `onSubmit`, replace the `window.location.href = ...` line with:
   ```ts
   const res = await fetch('https://formspree.io/f/xxxxxxx', {
     method: 'POST',
     body: data,
     headers: { Accept: 'application/json' },
   });
   setSent(res.ok);
   ```
   and make `onSubmit` `async`.

**Web3Forms**

1. Get an access key at web3forms.com.
2. Add `<input type="hidden" name="access_key" value="YOUR_KEY" />` inside the form.
3. Post `data` with `fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })` as above.

Update `contactSection.intro` and `form.sentNote` in `site.ts` so the wording matches.

## Project layout

```
index.html               meta tags, JSON-LD, root element
public/                  favicon, touch icon, og.png, brand/, robots.txt, sitemap.xml
scripts/prerender.mjs    writes server-rendered HTML into dist/index.html
src/content/site.ts      all copy
src/components/          Nav, Hero, Stat, BentoCard, ModelSelector, WorkCard, Timeline, Faq, ContactBrief, ...
src/sections/            one file per page section
src/lib/                 motion, 3D hero, shared PCB geometry, small helpers
src/styles/              tokens, base, layout, sections
```

## Design tokens

Colours, type scale, spacing and radii are CSS custom properties in `src/styles/tokens.css`. The dark theme is the `:root[data-theme='dark']` block in the same file. The site always opens in light mode; the sun/moon button in the nav (`src/components/ThemeToggle.tsx`) switches themes and remembers the choice in `localStorage` (`solkrit-theme`). The single accent is `--accent` (solder-mask green); use it only for calls to action, active states, status dots and key numbers.

## Brand assets

Taken from the live site at solkrit.in:

- `src/components/Logo.tsx`: the hexagonal "S" mark as an SVG path, traced from the site's logo PNG. It uses the current text colour, so it follows the light and dark themes.
- `public/brand/solkrit-wordmark.png`: the SOLKRIT wordmark, shown through a CSS mask so it also takes the theme colour.
- `public/favicon.svg`: the same mark (ink on light tabs, paper on dark).
- `public/apple-touch-icon.png`, `public/brand/solkrit-logo-512.png` and `public/og.png` are generated from the mark.

## Founder photo

The founder portrait is loaded from `https://www.solkrit.in/founder.jpg`. To self-host it, copy the file into `public/founder.jpg` and change `founder.photo` in `site.ts` to `/founder.jpg`.
