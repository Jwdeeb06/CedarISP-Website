# context.md — Cedar ISP React Showcase

This document explains what was built and changed, so anyone (you, a teammate, or
a future you) can pick the project up without re-reading the whole chat history.

---

## 1. What this project is

The original deliverable was a **static multi-page marketing/showcase site** for
**Cedar ISP** (a senior-capstone Windows desktop app for small ISPs). It shipped as
plain HTML/CSS/JS files (`index.html`, `features.html`, `pricing.html`,
`download.html`, `contact.html`) plus a `shared.css` design system and some
Babel-in-the-browser JSX "tweaks" panels.

It has been **rebuilt as a single-page React application** using Vite and React
Router, keeping the original visual design 1:1 while making it a clean, runnable,
deployable codebase. The latest round of work **replaced the placeholder mock UIs
with the four real product screenshots** you provided.

---

## 2. Tech stack

- **Vite** (build tool / dev server)
- **React 18**
- **react-router-dom** — client-side routing for the 5 pages
- **@fontsource** — self-hosted fonts (Instrument Serif, Inter Tight, JetBrains
  Mono) so the site renders correctly **with no internet connection**
- **Plain CSS** with the original design tokens (no Tailwind / CSS-in-JS)

---

## 3. Project structure

```
cedar-isp-react/
  index.html                 HTML entry (title, favicon, #root mount)
  vite.config.js             base: './' so it works on any host/subpath
  package.json
  README.md                  how to install / run / customize
  context.md                 this file
  public/
    assets/
      icon_256.png, icon_512.png, cedar-icon.svg   app icons
      screenshots/                                  ← REAL product captures
        dashboard.{png,webp}
        users.{png,webp}
        network-map.{png,webp}
        pos-terminal.{png,webp}
  src/
    main.jsx                 entry — font imports, CSS imports, router root
    App.jsx                  route table + shared Nav/Footer + scroll-reveal
    components/
      Nav.jsx                top nav: links, theme cycler, dark-mode toggle, mobile menu
      Footer.jsx             shared footer
      Mock.jsx               <Shot> component — frames a screenshot in window chrome
    pages/
      Home.jsx               hero, ticker, 9-module grid, showcase, how-it-works, pitch, CTA
      Features.jsx           8 capability groups + "See it in action" screenshot gallery
      Pricing.jsx            3 tiers, comparison table, accordion FAQ
      Download.jsx           download cards, requirements, post-install steps, release notes
      Contact.jsx            channels, mailto contact form, about-the-build stats
    hooks/
      useScrollReveal.js     IntersectionObserver adds `.in` to `.reveal` elements on scroll
    styles/
      shared.css             design tokens, nav, buttons, footer, page-hero (from original)
      landing.css            hero / modules / showcase / how / pitch / CTA layout (from original)
      app.css                React-component + per-page styles (incl. screenshot framing)
```

---

## 4. How the original was converted (chronological)

### Phase 1 — Scaffold & port the design
1. Extracted the uploaded `ISP_Management_System.zip` and read every page +
   `shared.css` to capture the design system (editorial-SaaS hybrid: Instrument
   Serif display, Inter Tight body, JetBrains Mono labels; cedar/blue palette;
   3 themes × light/dark).
2. Scaffolded a Vite + React project and added `react-router-dom`.
3. Rebuilt each of the 5 pages as React components, preserving copy and structure.
4. Rebuilt the original in-browser "tweaks" panel as proper **React state** in
   `Nav.jsx`: a theme cycler (cedar → midnight → warm) and a light/dark toggle,
   both driven by `data-theme` / `data-mode` attributes on `<html>`.
5. Rebuilt scroll-reveal animations with an `IntersectionObserver` hook.

### Phase 2 — Two bug fixes that mattered
- **Missing layout CSS.** The original kept all hero/modules/showcase layout CSS
  *inline inside each HTML file*, not in `shared.css`. Only porting `shared.css`
  caused the first render to collapse into unstyled stacked text. Fix: extracted
  the inline `<style>` blocks into `src/styles/landing.css` and imported it.
- **Fonts offline.** Replaced the Google Fonts `<link>` with **self-hosted
  @fontsource** packages imported in `main.jsx`, so fonts are bundled and the site
  works fully offline.

### Phase 3 — Real screenshots (this round)
Replaced the abstract CSS "mock UI" placeholders with the four real captures.

---

## 5. The screenshots — what was done

You uploaded four 1920×1032 PNGs. They were identified by their page titles and
mapped as follows:

| Uploaded file                       | Module shown   | Saved as            |
|-------------------------------------|----------------|---------------------|
| `Screenshot_2026-05-20_165808.png`  | Dashboard      | `dashboard.*`       |
| `Screenshot_2026-05-20_163824.png`  | Users          | `users.*`           |
| `Screenshot_2026-05-20_164949.png`  | POS Terminal   | `pos-terminal.*`    |
| `Screenshot_2026-05-20_165521.png`  | Network Map    | `network-map.*`     |

Processing (`public/assets/screenshots/`):
- Saved an **optimized PNG** (fallback) and a smaller **WebP** for each.
  WebP cut the network-map image from ~2.4 MB → ~435 KB, for example.
- Served via `<picture>` with a WebP `<source>` and a PNG `<img>` fallback, so
  modern browsers get the small file and older ones still work.

### "Fit perfectly" — how distortion was avoided
The screenshots are ~1.86:1. Rather than stretching them into a fixed box, a
reusable **`<Shot>`** component (in `Mock.jsx`) frames each one inside a browser
"window chrome" (rounded corners, red/yellow/green dots, a mono tag label) and the
image is sized with `object-fit` so the aspect ratio is never broken:

- **Showcase rows (Home)** and **gallery (Features)** — `shot-contain`, frame uses
  the screenshot's native `aspect-ratio: 1920 / 1032`, so the whole screen shows
  cleanly with no stretching.
- **Hero floating panes (Home)** — small rotated rectangles, so the image uses
  `object-fit: cover` with a sensible `object-position` (e.g. dashboard cropped
  from top-left, users from top-right) to fill the pane without distortion.

### Where each screenshot now appears
- **Home → hero panes:** dashboard, users, pos-terminal (cropped/cover).
- **Home → showcase rows:** dashboard, network-map, pos-terminal (full, framed).
- **Features → "See it in action" gallery:** all four, in a 2-column grid with
  serif captions, hover-lift, and short descriptions.

---

## 6. Themes

Three color themes (`cedar`, `midnight`, `warm`) plus a light/dark modifier,
toggled from the nav. Implemented with `data-theme` / `data-mode` attributes on
`<html>` and CSS custom properties — identical system to the original. The framed
screenshots have theme-aware shadows so they look right on both light paper and
dark navy surfaces.

---

## 7. Run / build

```bash
npm install
npm run dev        # dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build
```

`dist/` is a fully static bundle — deploy it to Netlify, Vercel, GitHub Pages, or
any static host. `vite.config.js` uses `base: './'` so relative paths work even
from a subdirectory.

---

## 8. Things still left as placeholders (easy to swap)

- **Download / external links** (installer, admin panel, license server) point to
  `#`. Replace with real URLs in `pages/Download.jsx`, `components/Footer.jsx`.
- **Contact form** uses a `mailto:` to `sales@cedar-isp.example` (no backend).
  Change the address in `pages/Contact.jsx`, or wire it to a real endpoint.
- **Copy / numbers** all live as plain data arrays at the top of each page
  component, so they're easy to edit.

---

## 9. Quick change recipes

- **Add another screenshot:** drop `name.png` + `name.webp` into
  `public/assets/screenshots/`, then use `<Shot name="name" alt="…" tag="…" />`
  anywhere (add it to the `GALLERY` array in `Features.jsx`, or to `SHOW` in
  `Home.jsx`).
- **Change the default theme:** in `components/Nav.jsx`, the `useState('cedar')`
  initial value (and the `THEMES` order for the cycler).
- **Reorder / rename pages:** the `links` array in `Nav.jsx` and the `<Route>`
  table in `App.jsx`.
