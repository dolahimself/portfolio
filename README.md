# Dola Popoola · Portfolio

UX research, design and engineering portfolio.

**Stack:** Vite 8 · React 19 · TypeScript · React Router · MDX case studies · Tailwind CSS 4 · Atkinson Hyperlegible Next ·
Vitest + Testing Library · oxlint + oxfmt · Bun

## Getting started

```sh
bun install
bun dev          # http://localhost:5173
```

## Scripts

| Command           | What it does                                 |
| ----------------- | -------------------------------------------- |
| `bun dev`         | Start the dev server                         |
| `bun run build`   | Type-check and build to `dist/`              |
| `bun run preview` | Serve the production build locally           |
| `bun run check`   | Lint, format check, type-check and run tests |
| `bun run test`    | Run tests in watch mode                      |
| `bun run format`  | Format everything with oxfmt                 |

## Where things live

```
src/
  content/
    site.ts              Name, intro copy, links, résumé/CV paths
    skills.ts            Skills shown as evidence (no self-ratings)
    case-studies/*.mdx   One file per case study (frontmatter + body)
  lib/case-studies.ts    Loads, types and sorts case studies
  lib/canvas-layout.ts   Positions projects on the /canvas page
  components/            Layout, Header, Footer, Hero, WorkGrid, CaseCard, CaseCover, SocialIcons…
  components/canvas/     ProjectCanvas + useCanvasView (pan, pinch, Ctrl/⌘-scroll zoom, keyboard)
  pages/                 Home, Work, CaseStudy, Canvas, About, Contact, NotFound
public/                  favicon, robots.txt, résumé/CV PDFs, hosting redirects
public/brand/            Logo SVGs: wordmark + monogram in blue / ink / white / light-blue, app icons
```

## Adding a case study

1. Copy `src/content/case-studies/_template.mdx.txt` to `NN-your-slug.mdx`.
2. Fill in the frontmatter. `outcome` is shown on cards, so lead with the result.
3. Write the body using the seven NN/g sections in the template.
4. Use `draft: true` while writing. Drafts only show in `bun dev`.
5. For NDA work, set `nda: true`. A note offering a walkthrough is added automatically.

## Before launch

- [ ] Real email and Behance / X / LinkedIn / Instagram links in `src/content/site.ts`
- [ ] `public/portrait.jpg` (then set `portrait` in `site.ts`)
- [ ] Project thumbnails in `public/work/` (set `cover` in each case study's frontmatter)
- [ ] `public/resume.pdf` and `public/cv.pdf`
- [ ] Replace the placeholder case studies
- [ ] `og:image` and `og:url` in `index.html`
- [ ] Prerender routes for SEO and link previews (SPA is fine to start)
- [ ] Lighthouse / axe pass on mobile

## Brand

- Brand blue `#006cff` (`--color-accent`), light blue `#4d9aff` for dark backgrounds, tint `#e6f0ff`.
- Logo master lives in Figma ("Dola — Logo"). `src/components/Logo.tsx` uses the same geometry and follows `currentColor`.
- Lottie animations are generated from the same geometry by `scripts/build-lottie.mjs` (`bun run lottie`):
  - `dola-wordmark.json` / `dola-wordmark-white.json`: header draw-on, 1s, plays on every page load.
  - `dola-loader.json`: favicon-style loader, 1.6s loop. Use `<Loader />` anywhere something loads.
  - Copies live in `public/brand/` for use outside the site (LottieFiles, apps, slides).

## Deploying

Vercel (`vercel.json`) and Netlify (`public/_redirects`) are configured for client-side routing.
Build command `bun run build`, output directory `dist`.
