# TODO — Things to add manually

## Must-do before sharing

- [ ] **Real CV PDF** — Drop at `public/cv/raihan-muhammed-cv.pdf`
- [ ] **Profile photo** — Replace portrait placeholder in `src/sections/About.tsx`
  - Use `<img src="/images/raihan.jpg" alt="Raihan Muhammed" className="w-full h-full object-cover" />`
  - Add photo to `public/images/raihan.jpg`
- [ ] **GitHub URL** — Update `src/sections/Contact.tsx` line with actual GitHub handle
- [ ] **Change admin password** — Update `VITE_ADMIN_PASSWORD` in `.env` (default is `raihan2026`)

## Nice-to-have

- [ ] **Project screenshots** — Replace gradient placeholders in project cards with real images
  - Add `imageUrl` field to projects in `src/data/projects.ts`
  - Render `<img>` inside the card image div
- [ ] **Open Graph image** — Add a real `public/og-image.png` (1200×630px)
- [ ] **Real domain** — Update `og:url` in `index.html` after Vercel deploy
- [ ] **Google Analytics / Plausible** — Add analytics script to `index.html`
- [ ] **Email form** — Replace mailto link with a Formspree/EmailJS form in Contact section
