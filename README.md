# tommasoscalici.dev

![CI/CD](https://github.com/TommasoScalici/tommasoscalici.dev/actions/workflows/ci.yml/badge.svg)

Engineering-first personal portfolio and public Single Source of Truth (SSOT) for **Tommaso Scalici** — Senior Full-Stack & Cloud AI Engineer ([tommasoscalici.dev](https://tommasoscalici.dev)). Built with a Hub & Spoke architecture showcasing enterprise Cloud AI systems, privacy-first mobile products, engineering case studies, and a dedicated spoke for independent progressive metal releases and curated focus playlists.

---

## Tech Stack

- **Runtime & Framework:** Node 24 · [Astro 7.5](https://astro.build) (Static SSG + Content Layer + Zod)
- **Language & Interactivity:** [TypeScript](https://www.typescriptlang.org) (Strict Mode) · Native Web Components (zero-JS by default)
- **Styling & Icons:** [Tailwind CSS 4](https://tailwindcss.com) (Obsidian Studio CSS-first tokens) · [Lucide](https://lucide.dev) & [Simple Icons](https://simpleicons.org)
- **Typography:** Inter & JetBrains Mono (via [@fontsource-variable](https://fontsource.org))
- **Quality & Tooling:** [Vitest 5](https://vitest.dev) · [ESLint 10](https://eslint.org) · [Prettier](https://prettier.io) · [Husky](https://typicode.github.io/husky/)
- **Hosting & Edge:** [Cloudflare Pages](https://pages.cloudflare.com) (Wrangler) via GitHub Actions

---

## Key Capabilities

- **Single Source of Truth (SSOT) & Private Layer:** Strictly typed `src/data/profile.ts` and `src/data/career.ts` modules paired with Zod-validated Content Collections (`projects`, `caseStudies`, `bio`, `music`, `playlists`, `legal`). Sensitive career assets remain isolated in a gitignored `.career-private/` directory.
- **Hub & Spoke Architecture + Case Studies:** Bento Hub landing page, dedicated Product Showcases (`/apps/taxcode/`, `/apps/alnetto/`), 4 bilingual Engineering Case Studies (`/projects/<slug>/`), print-ready single-column CV (`/cv/`, `/it/cv/`), About & Credentials, Uses & Gear, Music & Playlists, and a keyboard-first Command Palette (`⌘K` / `Ctrl+K`).
- **Agent-Ready & Structured Discovery:** Static JSON APIs (`/api/resume.json`, `/api/bio.json`, `/api/projects.json`, `/api/music.json`), dynamic `/llms.txt`, `/.well-known/` manifests (`openapi.yaml`, `api-catalog.json`, `ai-plugin.json`, `mcp/config.json`), and route-scoped Schema.org JSON-LD (`Person`, `SoftwareApplication`, `TechArticle`, `MusicAlbum`, `FAQPage`, `BreadcrumbList`).
- **Performance, Accessibility & Privacy:** 100/100/100/100 Google Lighthouse scores, critical CSS inlining, Obsidian Studio Dark/Light themes, bilingual EN (`/`) & IT (`/it/`) routing, and consent-gated analytics.

---

## Project Structure

```text
/
├── .career-private/          # Local-only private career layer (gitignored)
├── public/
│   └── .well-known/          # OpenAPI, API catalog, AI plugin, MCP & security manifests
├── scripts/
│   ├── build-cv.ts           # Playwright ATS PDF generator & unpdf text verifier
│   ├── build-linkedin-pack.ts # LinkedIn PDF audit & character-verified sync pack
│   └── check-github-drift.ts # Drift checker against GitHub profile README
├── src/
│   ├── assets/               # Optimized portrait, album & playlist artwork
│   ├── components/           # Astro UI & Native Web Components (cards, dialogs, pages, sections)
│   ├── content/              # Zod-validated collections (bio, case-studies, legal, music, playlists, projects)
│   ├── data/                 # Typed SSOT modules (profile.ts, career.ts, json-ld.ts, uses.ts, etc.)
│   ├── i18n/                 # EN / IT UI dictionaries
│   ├── layouts/              # Base & page layouts
│   ├── lib/                  # Pure utilities (resume-builder, llms-builder, navigation, seo, etc.)
│   ├── pages/                # File-based routes (/cv/, /projects/[slug], /api/*.json, /llms.txt, /it/*)
│   └── styles/               # Tailwind CSS v4 @theme tokens & Obsidian Studio variables
└── package.json              # Scripts & dependencies
```

---

## Commands

Run from the repository root:

| Command                   | Action                                              |
| :------------------------ | :-------------------------------------------------- |
| `npm install`             | Install dependencies                                |
| `npm run dev`             | Start local dev server at `localhost:4321`          |
| `npm run build`           | Build production static site to `./dist/`           |
| `npm run preview:local`   | Preview `./dist/` locally with Cloudflare Wrangler  |
| `npm run check`           | Run `astro check` (Astro + TypeScript diagnostics)  |
| `npm run lint`            | Run ESLint across the repository                    |
| `npm run lint:fix`        | Auto-fix ESLint issues                              |
| `npm run format`          | Format files with Prettier                          |
| `npm run format:check`    | Verify Prettier formatting                          |
| `npm test`                | Run the Vitest unit test suite (`vitest run`)       |
| `npm run cv:build`        | Generate ATS PDF in `.career-private/` & verify     |
| `npm run linkedin:pack`   | Generate LinkedIn sync pack & audit PDF export      |
| `npm run linkedin:banner` | Generate `1584x396` LinkedIn banner from Brand SSOT |
| `npm run github:drift`    | Check GitHub profile README drift against SSOT      |
| `npm run og:build`        | Regenerate `public/og-image.png` from Brand SSOT    |

---

## License

This project is open source and available under the [MIT License](LICENSE).
