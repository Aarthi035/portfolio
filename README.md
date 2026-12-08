# Arthi I — Software Engineer Portfolio

A single-page personal portfolio for **Arthi I**, a final-year B.Tech (AI & Data Science) student
targeting Software Engineer roles in backend, full-stack and cloud/DevOps. The site is written to
read like an engineer's portfolio — system design, microservices, APIs, CI/CD, security and cloud
first, with AI as a supporting strength.

## Tech stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (theme driven by CSS variables)
- **Framer Motion** for subtle, reduced-motion-aware animations
- **react-icons** for iconography
- Fonts: **Inter** (text) and **JetBrains Mono** (code-style accents)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Project structure

```
.
├─ public/
│  ├─ profile_photo.png   # portrait (hero + about + favicon + OG image)
│  └─ Arthi_Resume.pdf    # download button target
├─ src/
│  ├─ components/         # Navbar, Hero, About, Skills, Projects, Experience,
│  │                      # Education, Certifications, Contact, Footer + shared UI
│  ├─ data/               # all content lives here (profile, skills, projects, …)
│  ├─ hooks/              # useTheme, useActiveSection
│  ├─ lib/                # assetUrl helper
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ index.css           # Tailwind layers + theme tokens
├─ index.html             # SEO / Open Graph meta + pre-paint theme script
├─ tailwind.config.js
└─ vite.config.js
```

## Editing content

All content is data-driven — no copy is hard-coded in JSX. Update these files:

| File                              | Contents                                              |
| --------------------------------- | ----------------------------------------------------- |
| `src/data/profile.js`             | name, role, tagline, contact info, about, nav links   |
| `src/data/skills.js`              | skill groups                                          |
| `src/data/projects.js`            | projects + filter tags                                |
| `src/data/experience.js`          | experience timeline                                   |
| `src/data/education.js`           | education entries                                     |
| `src/data/certifications.js`      | certifications                                        |

**Project links** in `src/data/projects.js` are placeholders (`"#"`). Replace them with real
repository and demo URLs.

**Social preview URL:** `index.html` contains `https://YOUR-DOMAIN.example` placeholders in the
Open Graph / canonical tags — replace them with your deployed URL so link previews work.

## Theming

Colours are defined as CSS variables in `src/index.css` and exposed as Tailwind tokens in
`tailwind.config.js` (`bg`, `surface`, `elevated`, `line`, `content`, `muted`, `accent`,
`accent-strong`, `secondary`). Change the values in `:root` / `.dark` / `.light` to re-skin the
whole site. Dark is the default; the toggle persists the choice in `localStorage`.

## Deployment

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel, **New Project → Import** the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. Deploy. No extra configuration is required.

### GitHub Pages

The build uses a relative base (`base: './'` in `vite.config.js`), so it works on user/organisation
Pages and on project Pages without extra settings.

**Option A — `gh-pages` package**

```bash
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

Then set **Settings → Pages → Source** to the `gh-pages` branch.

**Option B — GitHub Actions**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

If your host requires an absolute asset path, set `base` in `vite.config.js` to `'/<repo-name>/'`.

## Accessibility & performance notes

- Semantic landmarks, skip link, keyboard-focus styles and `aria-label`s on icon buttons.
- Dark and light themes both meet contrast targets.
- Animations respect `prefers-reduced-motion`.
- Fonts are preconnected; images are sized and lazily decoded where appropriate.
