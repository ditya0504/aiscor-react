<<<<<<< HEAD
# AISCOR – React Website

A responsive React (Vite) recreation of the AISCOR marketing website: sticky header with mobile menu, technologies strip, services, statistics, project carousel, process, why-choose-us, testimonials carousel, industries hexagon grid, client logos, contact CTA and footer, plus Services, Company, Blog and Contact pages.

## Requirements

- Node.js 18 or newer
- npm 9 or newer

## Install and run

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```
aiscor-react/
  public/
    images/           logos of technologies, clients, project previews, hero art
    logo/             AISCOR logo
  src/
    assets/
    components/       Header, Footer, TechnologySection, Services, Statistics,
                      Projects, Process, WhyChooseUs, Testimonials, Industries,
                      ClientLogos, ContactCTA, QuoteForm, QuoteModal, BackToTop, PageHero
    hooks/            useCarousel.js (carousel + responsive visible count)
    pages/            Home, ServicesPage, About, Blog, Contact
    styles/           global.css, Header.css, Footer.css, Home.css, Responsive.css
    data.js           all site copy, links and contact details in one place
    App.jsx           routes, quote modal context, smooth hash scrolling
    main.jsx
  index.html
  package.json
  vite.config.js
```

## Editing content

- Text, links, phone and email: `src/data.js`
- Colors and fonts: CSS variables at the top of `src/styles/global.css`
- Breakpoints: `src/styles/Responsive.css` (1280, 1100, 900, 640 and 380 px)

## Quote and contact form

The form validates name, email, optional phone, service and message. There is no backend: on a valid submit it opens the visitor's email app with a pre-filled message to `Info@aiscor.com`. To send through a server or a form service instead, replace the `mailto:` line in `src/components/QuoteForm.jsx`.

## Notes

- The thumbnails, technology logos and client logos in `public/images/` were cut from the reference screenshot. Replace them with the original full-resolution files from the AISCOR media library for the sharpest result (keep the same file names).
- The testimonial cards use the review text visible on the reference page, truncated as on the original. Paste the full reviews and reviewer names into `src/data.js` if you have them.
- Fonts (Plus Jakarta Sans, Inter) load from Google Fonts.
=======
# aiscor-react
>>>>>>> 8d16369e8b778aafd8d307117c6c64ec8e231a74
