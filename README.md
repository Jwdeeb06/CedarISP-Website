# Cedar ISP — React Showcase

A React + Vite rebuild of the Cedar ISP marketing/showcase site. Originally a set
of static HTML pages, now a single-page app with client-side routing, a live theme
switcher, scroll-reveal animations, and self-hosted fonts (works fully offline).

## Stack

- **Vite** + **React 18**
- **react-router-dom** for the 5 routed pages
- **@fontsource** self-hosted fonts (Instrument Serif, Inter Tight, JetBrains Mono)
- Plain CSS with the original design tokens (3 themes × light/dark)

## Run it

```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # preview the production build
```

## Project structure

```
src/
  main.jsx              entry — font + style imports, router root
  App.jsx               route table + shared Nav/Footer + scroll-reveal
  components/
    Nav.jsx             top nav: links, theme cycler, dark-mode toggle, mobile menu
    Footer.jsx          shared footer
    Mock.jsx            <Shot> — frames a real screenshot in browser window chrome
  pages/
    Home.jsx            hero, ticker, 9-module grid, showcase, how-it-works, pitch, CTA
    Features.jsx        8 capability groups
    Pricing.jsx         3 tiers, comparison table, accordion FAQ
    Download.jsx        download cards, requirements, post-install steps, release notes
    Contact.jsx         channels, mailto contact form, about-the-build stats
  hooks/
    useScrollReveal.js  IntersectionObserver that adds `.in` to `.reveal` elements
  styles/
    shared.css          design tokens, nav, buttons, footer, page-hero (from original)
    landing.css         hero / modules / showcase / how / pitch / CTA layout (from original)
    app.css             React-component + per-page styles
public/
  assets/               app icons
```

## Themes

Three color themes (`cedar`, `midnight`, `warm`) and a light/dark mode modifier,
toggled from the nav. Implemented via `data-theme` / `data-mode` attributes on
`<html>` and CSS custom properties — same system as the original site.

## Customizing

- **Real screenshots:** the hero panes, the Home showcase rows, and the Features
  "See it in action" gallery use real product captures in
  `public/assets/screenshots/` (WebP with PNG fallback, framed in window chrome by
  the `<Shot>` component in `src/components/Mock.jsx`). To add more, drop
  `name.png` + `name.webp` in that folder and use `<Shot name="name" alt="…" />`.
- **Links:** download buttons and external resource links currently point to `#`.
  Replace with your real installer / admin-panel / license-server URLs.
- **Content:** all copy lives as plain data arrays at the top of each page component.

See `context.md` for a full write-up of how the site was built and how the
screenshots were integrated.
