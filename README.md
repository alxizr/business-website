# Business Website — Astro 7

A fast, responsive, content-driven business website built with **[Astro](https://astro.build) v7**.

Every page pulls its content from a single file — `src/config/site.ts` — so you can
rebrand the whole site (name, services, testimonials, team, contact details) without
touching any component or page code.

> The content currently in `src/config/site.ts` is **sample content** for a fictional
> business ("Meridian Studio"). Replace it with your real details — see
> [Make it yours](#-make-it-yours).

## ✨ What's inside

| Page        | Route       | Contents                                                                 |
| :---------- | :---------- | :----------------------------------------------------------------------- |
| Home        | `/`         | Hero, stats band, services grid, process, testimonials, CTA               |
| Services    | `/services` | Full service breakdown with deliverables, FAQ                             |
| About       | `/about`    | Story, pull-quote, facts, values, team                                    |
| Contact     | `/contact`  | Contact form (ready to wire up), direct contact methods, next steps        |
| Not found   | `404`       | Friendly 404 page                                                          |

No client-side framework is used. The only JavaScript on the site is the mobile
menu toggle; everything else is static HTML + CSS. Fonts (Inter + Fraunces) are
self-hosted via [Fontsource](https://fontsource.org), so nothing loads from Google.

## 🚀 Quick start

```sh
git clone https://github.com/alxizr/business-website.git
cd business-website
npm install
npm run dev
```

Open [localhost:4321](http://localhost:4321) — the dev server rebuilds on every save.

## 🧞 Commands

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start local dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`        |
| `npm run preview` | Preview the production build locally          |

## 📁 Project structure

```text
/
├── public/
│   ├── favicon.svg        # Site favicon (star mark)
│   └── robots.txt
├── src/
│   ├── config/
│   │   └── site.ts        # ⭐ ALL site content lives here
│   ├── components/
│   │   ├── BrandMark.astro # The star logo mark
│   │   ├── CTA.astro       # Reusable call-to-action band
│   │   ├── Footer.astro
│   │   ├── Header.astro    # Sticky nav + mobile menu
│   │   ├── Icon.astro      # Inline SVG icon set
│   │   ├── PageHeader.astro
│   │   └── ServiceCard.astro
│   ├── layouts/
│   │   └── BaseLayout.astro # <head>, SEO meta, header, footer
│   ├── pages/               # File-based routing (one file = one page)
│   │   ├── index.astro
│   │   ├── services.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   └── 404.astro
│   └── styles/
│       └── global.css      # Design tokens + all styles
├── astro.config.mjs
└── package.json
```

## ✏️ Make it yours

1. **Replace the sample content** — edit `src/config/site.ts` (name, tagline,
   contact details, services, testimonials, team, FAQ…). The whole site updates
   automatically.
2. **Set your domain** — `url` in `src/config/site.ts` currently points at GitHub
   Pages (`https://alxizr.github.io`). When you move to a custom domain, change it
   (and `base` in `astro.config.mjs`) to match. Canonical and social tags turn on
   automatically.
3. **Connect the contact form** — see the next section.
4. **Swap the favicon** — replace `public/favicon.svg` (the current one is a
   teal star).
5. **Optional: change the look** — all colors, fonts, radii, and shadows are
   design tokens in the `:root` block at the top of `src/styles/global.css`.
   Change `--accent` and `--accent-deep` to recolor the entire site.
6. **Optional: add your logo** — replace the star in `src/components/BrandMark.astro`
   with your SVG.

## 📮 Connect the contact form

The form in `src/pages/contact.astro` is static HTML. The quickest way to make it
send real emails:

**Option A — Formspree (recommended, ~5 minutes)**

1. Create a free account at [formspree.io](https://formspree.io) and create a form.
2. Replace `method="post" action="#"` on the `<form>` in `src/pages/contact.astro`
   with the endpoint they give you, e.g. `method="post" action="https://formspree.io/f/yourid"`.
3. Done — submissions arrive in your inbox.

**Option B — Netlify Forms** — if you deploy on Netlify, add `netlify` attribute to
the form tag and follow [their docs](https://docs.netlify.com/forms/setup/).

**Option C — your own backend** — point the `action` at your API endpoint.

## ☁️ Deploy

Because the site is fully static (`npm run build` → `dist/`), any host works:

- **Vercel / Netlify / Cloudflare Pages** — import this repo, pick "Astro" as the
  framework preset, deploy. Nothing else to configure.
- **GitHub Pages** — live at `https://alxizr.github.io/business-website/`.
  Pages is configured to serve the **`gh-pages` branch** (repo Settings →
  Pages → Source: `gh-pages`). To publish a new version:

  ```sh
  npm run build
  npx gh-pages -d dist
  ```

  Optionally, a GitHub Actions workflow (`.github/workflows/deploy.yml`) can
  automate this on every push to `main` — create it via the GitHub web UI or
  with a token that has the `workflow` scope, with build job
  (`actions/checkout` → `setup-node` 24 → `npm ci` → `npm run build` →
  `upload-pages-artifact` → `deploy-pages`, Pages source "GitHub Actions"),
  then switch the Pages source to "GitHub Actions". Notes:
  - On the GitHub **Free** plan, Pages is only available for **public** repos —
    private repos need GitHub Pro/Team.
  - `site` and `base` live in `astro.config.mjs` (and `url` in
    `src/config/site.ts`). If you rename the repo, update `base` to match. On a
    custom domain, set `base: '/'` and `url` to your domain.

## 🧭 Tech notes

- **Astro v7** — static output, zero framework runtime.
- **TypeScript** — the site config is fully typed; your editor will flag typos.
- **Accessibility** — semantic HTML, skip link, focus styles, `aria` attributes,
  keyboard-friendly mobile menu, respects `prefers-reduced-motion`.
- **SEO** — per-page titles/descriptions, canonical + Open Graph tags, robots.txt.

## 🔍 SEO & AI discoverability

The site is optimized for classic search engines **and** AI assistants /
answer engines (ChatGPT, Claude, Gemini, Perplexity, Kimi, GLM, MiniMax — the
GEO/AEO/AIEO stack):

- **Sitemap** — `@astrojs/sitemap` generates `sitemap-index.xml` on every build;
  referenced from `robots.txt` and `<link rel="sitemap">`.
- **Structured data** — JSON-LD generated from `site.ts` in
  `src/config/schema.ts`: Organization + ProfessionalService, WebSite, Service
  list, FAQPage, Person (team), ContactPage, BreadcrumbList.
- **Social cards** — Open Graph + Twitter `summary_large_image` tags with a
  branded `og-image.png` (1200×630).
- **robots meta** — `index, follow, max-image-preview:large, max-snippet:-1` so
  snippets and answers can quote the content.
- **AI-friendly robots.txt** — explicitly welcomes GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot/Claude-User/Claude-SearchBot, Google-Extended,
  PerplexityBot/Perplexity-User, meta-externalagent, Applebot, Amazonbot, CCBot
  and Bytespider, and points to the sitemap.
- **llms.txt + llms-full.txt** — generated at build time from `site.ts`
  (`src/pages/llms.txt.ts`, `src/pages/llms-full.txt.ts`) per the
  [llmstxt.org](https://llmstxt.org/) convention, giving LLMs a concise
  overview plus the full site content in one fetch.
- **404** is `noindex` so it never pollutes indexes.

After deploying, submit the site to [Google Search
Console](https://search.google.com/search-console) and [Bing
Webmaster Tools](https://www.bing.com/webmasters) to speed up indexing.
