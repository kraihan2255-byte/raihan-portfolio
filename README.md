# Raihan Muhammed — Portfolio

Personal portfolio for Raihan Muhammed, Full-stack React Developer.
Built with Vite + React 18 + TypeScript + Tailwind CSS + Framer Motion + GSAP.

## Quick Start

```bash
cp .env.example .env        # Set your admin password
yarn                        # Install deps
yarn dev                    # Start dev server at http://localhost:5173
```

## Edit Content

All site content lives in `src/data/` as typed TypeScript constants.
No need to touch JSX files for routine content edits.

| File | What it controls |
|------|-----------------|
| `src/data/projects.ts` | Project cards, descriptions, stack, categories |
| `src/data/experience.ts` | Work history timeline |
| `src/data/skills.ts` | Skill bento-grid groups |
| `src/data/education.ts` | Education cards |

## CV Upload Flow

### Drop a PDF (static default)
Place your CV at:
```
public/cv/raihan-muhammed-cv.pdf
```
Every "Download CV" button across the site will serve this file.

### Admin upload (runtime replacement)
1. Visit `/admin` (not linked in nav — direct URL only)
2. Enter your admin password (set in `.env` as `VITE_ADMIN_PASSWORD`)
3. Drag & drop or click to upload a new PDF (max 5MB)
4. The upload is stored in **IndexedDB** — persists across page reloads
   in the same browser, but not across devices
5. Use "Revert to Default" to fall back to the static file

**Security caveat:** This is frontend-only auth. The password is compiled
into the JS bundle and visible to anyone who inspects the source.
Fine for a personal portfolio. If you need real protection, add a backend endpoint.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_ADMIN_PASSWORD` | `raihan2026` | Admin panel password (change this!) |

## Deploy to Vercel

```bash
yarn build          # TypeScript check + production build
vercel --prod       # One-command deploy
```

Vercel auto-detects Vite. No extra config needed.

## Tech Stack

- **Framework**: Vite 5 + React 18 + TypeScript (strict)
- **Styling**: Tailwind CSS v3 + tailwind-merge + clsx
- **Animation**: Framer Motion + GSAP + ScrollTrigger
- **Scroll**: Lenis (smooth scrolling, wired to GSAP)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Toasts**: react-hot-toast
- **IndexedDB**: idb-keyval
- **Fonts**: Geist Sans + Geist Mono (npm), Instrument Serif (Google Fonts)
