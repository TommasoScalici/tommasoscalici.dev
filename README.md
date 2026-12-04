# Tommaso Scalici - Personal Website

![CI/CD](https://github.com/TommasoScalici/tommasoscalici.dev/actions/workflows/ci.yml/badge.svg)

A personal portfolio website that bridges the worlds of software engineering and music composition. Built with modern web technologies, this site features a bilingual interface (English/Italian) and showcases both technical projects and musical releases.

## 🚀 Tech Stack

- **Framework:** [Astro 7](https://astro.build) (SSG Mode)
- **UI Architecture:** Native Web Components (Vanilla TypeScript)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com) & [Lucide Icons](https://lucide.dev)
- **Typography:** Inter & JetBrains Mono (via [@fontsource](https://fontsource.org))
- **Deployment:** [Cloudflare Pages](https://pages.cloudflare.com) via GitHub Actions

## ✨ Features

- **💯 Excellence:** Achieved **100/100/100/100** on Google Lighthouse (Performance, Accessibility, Best Practices, SEO).
- **🎨 UX/UI:** Responsive design with **Dark/Light Mode**, glassmorphism effects, and smooth animations.
- **🌍 Bilingual:** Fully localized content in English and Italian (`/` and `/it`).
- **🚀 Performance:** Critical CSS inlining, Font optimization, and LCP prioritization.
- **🔒 Type Safety:** Strict TypeScript + Zod content schemas.
- **🎵 Music Integration:** Pre-save functionality and smart link routing for music releases.

## 📂 Project Structure

```text
/
├── public/           # Static assets
├── src/
│   ├── components/   # Astro & Web Components (Header, Cards, etc.)
│   ├── content/      # Managed content (Bio, Music, Projects, Legal)
│   ├── data/         # Data files and constants
│   ├── layouts/      # Base page layouts
│   ├── pages/        # Route definitions (including /it/ sub-routes)
│   └── styles/       # Global styles (Tailwind directives)
└── package.json      # Project dependencies and scripts
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                 | Action                                      |
| :---------------------- | :------------------------------------------ |
| `npm install`           | Installs dependencies                       |
| `npm run dev`           | Starts local dev server at `localhost:4321` |
| `npm run build`         | Build your production site to `./dist/`     |
| `npm run preview:local` | Preview your build locally with Wrangler    |
| `npm run check`         | Run Astro's TypeScript checker              |
| `npm run lint`          | Run ESLint to verify code quality           |
| `npm test`              | Run Vitest unit test suite                  |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
