# Khansa Younas — Personal Portfolio

A modern, elegant and fully responsive personal portfolio for **Khansa Younas** —
Web Engineer, UI/UX Designer and Cybersecurity Enthusiast.

Built with **React 19 + TypeScript + Vite + Tailwind CSS v4**, with **Lucide** and
**Simple Icons (via react-icons)** iconography. The design uses a premium minimal
identity of **Emerald Green, Cream Beige and Pure White**, elegant serif display
type (Cormorant Garamond) paired with Manrope, subtle motion and a spacious layout.

> **Frontend-only project.** There is no authentication, login, dashboard, backend
> server, database or API integration. Platforms such as **Render** and **Neon**
> appear *only* as technologies Khansa uses in the Tools section — this portfolio
> does not connect to or configure them as services.

---

## ✨ Features

- Premium, minimal visual identity with an emerald / cream / white palette
- Fully responsive across mobile, tablet and desktop (tested at 390 / 768 / 1440 px)
- Sticky frosted navigation with scroll-spy active states
- Elegant full-screen mobile menu with staggered links, Escape-to-close and a focus trap
- Hero with editorial portrait treatment, floating credential cards and a rotating monogram stamp
- About section with the official biography, a pull quote, current-focus highlight and four interest areas
- Skills presented as **three visually distinct cards** (Web Engineering · Cybersecurity · UI/UX Design) — **no misleading proficiency percentages**
- Tools & Technologies grid with real brand icons for all 14 tools
- Featured **Door2Door** project in a premium **“Coming Soon”** presentation — alongside live security-awareness projects (**CyberSpaceAlert** & **CyberSheild**) with live demo and GitHub links
- Dedicated **Education & Experience** section showcasing the Associate Degree in Web Design and Development from **Virtual University of Pakistan**, SKA Community leadership and six internships
- Data-driven projects, education and experience: add or edit entries in a single file
- Contact section with clickable email / GitHub / LinkedIn and a working **copy-email** button
- Rich footer with navigation, socials, copyright and a back-to-top control
- Scroll-reveal animations, reading-progress bar, marquee strip and micro-interactions
- Respects `prefers-reduced-motion`
- Accessible: semantic landmarks, labelled icon links, keyboard-visible focus, ARIA states and sufficient contrast
- SEO/meta tags, Open Graph/Twitter cards and JSON-LD `Person` structured data
- One-command production build; deploy-ready for **Vercel** and **GitHub Pages**

---

## 🧱 Tech Stack

| Concern        | Technology |
| -------------- | ---------- |
| UI library     | React 19 |
| Language       | TypeScript (strict) |
| Build tool     | Vite 7 |
| Styling        | Tailwind CSS v4 (CSS-first `@theme` tokens) |
| Icons          | `lucide-react`, `react-icons` (Simple Icons / Tabler / Font Awesome) |
| Fonts          | Cormorant Garamond (serif display) + Manrope (sans), via Google Fonts |
| Deployment     | Vercel · GitHub Pages (Actions workflow included) |

> The project includes `vite-plugin-singlefile`, so the production build inlines
> all JS/CSS and the portrait into a single self-contained `dist/index.html`.
> This makes the site trivial to host anywhere static files are served.

---

## 📁 Project Structure

```
.
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Actions → GitHub Pages
├── public/
│   ├── .nojekyll                # Disables Jekyll processing on GitHub Pages
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── khansa-younas.jpg    # Hero portrait (replace with a real photo anytime)
│   ├── components/
│   │   ├── icons/
│   │   │   └── GitHubPagesIcon.tsx
│   │   ├── BackToTop.tsx        # Floating back-to-top button
│   │   ├── Contact.tsx
│   │   ├── ExperienceEducation.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Marquee.tsx
│   │   ├── Navbar.tsx           # Desktop nav + accessible mobile menu
│   │   ├── ProfilePortrait.tsx
│   │   ├── Projects.tsx         # Coming-soon card + live-project card
│   │   ├── Reveal.tsx           # IntersectionObserver scroll reveal
│   │   ├── ScrollProgress.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── Skills.tsx
│   │   ├── SocialLinks.tsx
│   │   └── Tools.tsx
│   ├── data/
│   │   └── portfolio.ts         # ★ All content lives here (edit this file)
│   ├── hooks/
│   │   └── useActiveSection.ts  # Scroll-spy
│   ├── lib/
│   │   └── styles.ts            # Shared button class strings
│   ├── utils/
│   │   └── cn.ts                # clsx + tailwind-merge helper
│   ├── App.tsx                  # Page composition
│   ├── main.tsx                 # React entry
│   ├── index.css                # Tailwind import + design tokens + motion CSS
│   └── vite-env.d.ts
├── index.html                   # Meta/SEO, fonts, favicon, JSON-LD
├── vercel.json                  # Vercel build + SPA rewrite configuration
├── vite.config.ts               # Base Vite config (base: "/")
├── vite.config.ghpages.ts       # GitHub Pages build (auto sub-path base)
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 20+** (18+ works) and **npm 10+**

### Install & run locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (http://localhost:5173)
npm run dev

# 3. Create a production build in dist/
npm run build

# 4. Preview the production build locally (http://localhost:4173)
npm run preview
```

### Type-check (optional)

The build itself runs Vite only. To run the full TypeScript check:

```bash
npx tsc --noEmit
```

---

## ✏️ Customizing the Portfolio

Almost all content is centralized in **`src/data/portfolio.ts`** — no component
editing required for routine updates.

### Update personal details, links and biography

Edit the `profile`, `contact` and `socialLinks` objects:

```ts
export const contact = {
  email: "aliflam401204@gmail.com",
  emailHref: "mailto:aliflam401204@gmail.com",
  githubUrl: "https://github.com/Ansa-007/",
  githubDisplay: "github.com/Ansa-007",
  githubHandle: "@Ansa-007",
  linkedinUrl: "https://www.linkedin.com/in/khansaayounas/",
  linkedinDisplay: "linkedin.com/in/khansaayounas",
  linkedinHandle: "/in/khansaayounas",
};
```

The official biography paragraphs live in `profile.aboutParagraphs` and the
“Currently working on” highlight in `profile.currentFocus`.

### Replace the portrait

The hero uses `src/assets/khansa-younas.jpg` (an elegant editorial stand-in
illustration). To use the real photograph:

1. Drop your photo at `src/assets/khansa-younas.jpg` (or any filename).
2. If the filename changes, update the import at the top of
   `src/components/ProfilePortrait.tsx`:

```ts
import profileImage from "../assets/khansa-younas.jpg";
```

Recommended: a portrait-orientation JPG/PNG (e.g. 1024×1280 or larger). The arch
frame uses `object-cover` with a tuned focal position.

### Edit skills and tools

- Skill categories and their tag arrays: `skillCategories` in `src/data/portfolio.ts`.
- Tools: the `tools` array — each entry has `name`, `icon` and a hover `color`.

### Add a new project

Projects are rendered from the `projects` array in `src/data/portfolio.ts`.

**A) Another “Coming Soon” project:**

```ts
{
  id: "my-new-project",
  name: "My New Project",
  status: "coming-soon",
  kicker: "Featured Project · 02",
  summary: "A short, accurate note about what is coming.",
}
```

**B) A live project** — the UI automatically renders a full card with links:

```ts
{
  id: "my-live-project",
  name: "My Live Project",
  status: "live",
  kicker: "Featured Project · 02",
  summary: "One-line hook shown on the card.",
  description: "A longer, accurate description written at launch.",
  tags: ["React.js", "TypeScript", "Tailwind CSS"],
  liveUrl: "https://your-project.example",
  repoUrl: "https://github.com/Ansa-007/your-repo",
  image: "/images/my-project.jpg", // optional — put the file in public/images/
}
```

> For images referenced as `/images/...`, place the file in `public/images/`.
> Because the GitHub Pages build uses a sub-path base, prefer importing images
> from `src/assets/` (Vite rewrites the URLs with the correct base) or use
> `import.meta.env.BASE_URL` when building public-folder URLs.

### Change colors, fonts or motion

Design tokens (the emerald / cream scales, ink colors, fonts and shadows) are
CSS custom properties in the `@theme` block at the top of **`src/index.css`**.
Fonts are loaded in **`index.html`**. Reveal/animation timing lives in the same
stylesheet and in `src/components/Reveal.tsx`.

---

## 🌐 Deployment

### A) Vercel (recommended — zero config)

The repository includes **`vercel.json`** and Vite is auto-detected.

**Using the Vercel dashboard:**

1. Push the project to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects **Vite** with:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to `main` redeploys automatically.

**Using the Vercel CLI:**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

`vercel.json` contains an SPA fallback rewrite to `/index.html`, which is harmless
for this single-page anchor site and future-proofs adding client-side routing.

### B) GitHub Pages

#### Option 1 — Included GitHub Actions workflow (recommended)

The workflow **`.github/workflows/deploy.yml`** builds and deploys automatically.

1. Push this project to a GitHub repository (e.g. `khansa-younas-portfolio`).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Push to `main` (or run the workflow manually from **Actions → Deploy Portfolio to GitHub Pages → Run workflow**).
5. The site will be live at:

   ```
   https://<your-username>.github.io/<repository-name>/
   ```

The workflow builds with **`vite.config.ghpages.ts`**, which reads the
`GITHUB_REPOSITORY` environment variable and sets the correct Vite
[`base`](https://vite.dev/config/shared-options.html#base)
(`/<repository-name>/`) automatically — no manual edits needed.

#### Option 2 — Manual build & publish to a `gh-pages` branch

GitHub Pages project sites are served from a sub-path, so set the base yourself:

1. Open `vite.config.ts` and set `base` to your repository name:

   ```ts
   export default defineConfig({
     base: "/your-repository-name/",
     // ...existing config
   });
   ```

   (Alternatively use the ready-made config without editing the tracked file:
   `npx vite build --config vite.config.ghpages.ts` with `BASE_PATH=/your-repo/`.)

2. Build and publish the `dist` folder:

   ```bash
   npm run build
   npx gh-pages -d dist
   ```

3. In **Settings → Pages**, set the source to the `gh-pages` branch root.

> A `public/.nojekyll` file is included so GitHub Pages serves all assets and
> dot-prefixed paths without Jekyll processing.

### Routing compatibility

This portfolio is a **single scrolling page with in-page anchors** (`#about`,
`#projects`, …) and no client-side router, so deep links work on any static host
without special 404 rules. The anchor navigation uses native fragment scrolling
with `scroll-padding-top` to offset the fixed header. If you later add
`react-router`, add a `404.html` copy of `index.html` for GitHub Pages SPA
fallbacks (the Vercel rewrite is already in place).

---

## ♿ Accessibility & Quality

- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>` with
  `aria-labelledby`, `<footer>`
- Skip-to-content link
- Every icon-only control has an `aria-label`; external links use
  `rel="noopener noreferrer"`
- Mobile dialog uses `role="dialog"`, `aria-modal`, `aria-expanded`,
  Escape-to-close, scroll lock and a Tab focus trap
- Visible keyboard focus styles and WCAG-conscious contrast (deep pine on cream)
- All motion is disabled/reduced under `prefers-reduced-motion`
- Scroll-reveal content defaults to visible when JS/observers are unavailable to animations

---

## 🔒 Scope Notes

This repository is a **static frontend portfolio**. It deliberately contains **no**:

- Authentication / login / signup / user accounts
- Protected routes or dashboards
- Backend server, Express API, PostgreSQL/Neon connection or Render service
- Server-side functionality of any kind

`Render`, `Neon`, `Vercel`, `GitHub Pages`, `Cloudinary`, etc. are listed purely as
tools/technologies Khansa has experience with.

---

## 📬 Contact

- **Email:** [aliflam401204@gmail.com](mailto:aliflam401204@gmail.com)
- **GitHub:** [https://github.com/Ansa-007/](https://github.com/Ansa-007/)
- **LinkedIn:** [https://www.linkedin.com/in/khansaayounas/](https://www.linkedin.com/in/khansaayounas/)

© 2026 Khansa Younas. Crafted with React, TypeScript, Tailwind CSS and care.
