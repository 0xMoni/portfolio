# monikumari.vercel.app

Personal engineering portfolio of Moni Kumari: five flagship case studies, a project archive, skills linked to the
projects that use them, open-source work, achievements and contact.

## Stack

- **Next.js 16** (App Router, all routes statically prerendered) · **React 19** · **TypeScript**
- **Tailwind CSS v4** with design tokens as CSS variables (`src/app/globals.css`)
- **Geist / Geist Mono** via `next/font`
- No runtime UI dependencies beyond React/Next. Icons are inline SVG; motion is CSS only.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (static)
npm run lint         # ESLint (next/core-web-vitals + TS)
npm run typecheck    # tsc --noEmit
npm test             # content-integrity tests (Node's built-in runner, Node 22.6+)
```

## Structure

```
src/
  app/
    page.tsx                 homepage (sections in order)
    work/page.tsx            case-study index + archive
    work/[slug]/page.tsx     case study, generated from content
    about/page.tsx
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
  components/
    layout/                  header (mobile menu, active route), footer, theme toggle
    sections/                homepage sections
    projects/                featured row, preview, metrics, case-study block renderer, device frames
    diagrams/                Flow (pipelines, as accessible ordered lists), Bars (chart + data table)
    ui/                      buttons, links, copy-email, icons
  content/
    types.ts                 the content model
    projects.ts              the five flagship projects and their case studies
    profile.ts               profile, links, skills, achievements, education, open source, archive
tests/content.test.ts        rules the content must follow
public/
  projects/<slug>/           real screenshots (WebP)
  moni.jpeg  resume.pdf
```

## Editing content

Everything visible comes from `src/content/`. Pages never hard-code project data.

- **Update a project:** edit its entry in `projects.ts`. Case studies are a list of `sections`, each a list of typed
  `blocks` (`p`, `list`, `code`, `flow`, `bars`, `table`, `callout`, `image`).
- **Add a flagship project:** add an entry to `projects.ts` and update the order assertion in `tests/content.test.ts`.
  The route, sitemap entry, homepage row and metadata are generated from it.
- **Add an archive project / achievement / contribution / skill:** edit `profile.ts`.
- **Metrics must carry context.** Every `Metric` has a `context` string describing the conditions it was measured
  under; the tests fail if it's missing.
- **Replace the résumé:** overwrite `public/resume.pdf` and update `profile.resumeUpdated`.
- **Screenshots:** put real captures in `public/projects/<slug>/`, convert to WebP
  (`cwebp -q 82 in.png -o out.webp`), and reference them with their pixel `width`/`height`.

## Content accuracy

Every claim is traceable to a public repository or to the résumé. Things deliberately **not** published because the
public code doesn't show them:

- UniTrack: Razorpay *webhooks*, idempotent webhook handling, out-of-order event handling, subscription grace periods,
  Firebase Cloud Functions. The public `UniTrack-web` repo shows one-time 30-day payments verified by an HMAC check on
  the checkout signature. If that work lives in a private repo, add it to `projects.ts`.
- goIRL: "PostgreSQL full-text search" (search is an in-app text filter) and "3D map" (the map is 2D MapLibre GL).
- Open source: the four-file `getInitials` fix (TBE-Web #1135) was **closed, not merged**. The site shows the merged PR,
  #1113.

## Design notes

- One neutral scale plus one accent (the previous site's teal, desaturated). Light and dark themes; the initial theme is
  set by an inline script before first paint, following the OS unless the visitor chose one.
- All text/background token pairs clear WCAG AA (lowest is 5.05:1).
- Motion: a single entrance fade on the hero and a bar-grow on charts; everything is disabled under
  `prefers-reduced-motion`.
- Diagrams are HTML, not images: pipelines are ordered lists, charts ship a screen-reader data table.

## Deploy

The project is a standard Next.js app on Vercel. Pushing to the production branch deploys it; `vercel --prod` also
works. No environment variables are required.
