# Handy Tony

Marketing website for **Handy Tony** — an independent handyman based in East London.

Built with **Vite + React + TypeScript + Tailwind CSS v4** and React Router.

## Pages

- **Home** – hero, why-choose promises, services preview, testimonial, Checkatrade call-out
- **Services** – detailed breakdown of every service offered
- **Gallery** – a grid of representative work
- **About** – introduction to Tony
- **Contact** – contact details + enquiry form (opens the visitor's email app)

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
npm run build    # type-check + build to /dist
npm run preview  # preview the production build locally
```

## Editing your details

All business details (name, phone, email, area, Checkatrade review link) live in
one place: [`src/data/site.ts`](src/data/site.ts).

The list of services (titles, descriptions, photos) lives in
[`src/data/services.ts`](src/data/services.ts).

## Images

### Gallery (dynamic — no code changes needed)

The gallery builds itself from whatever is in **`src/images/gallery/`**. Drop
in a photo and it appears automatically; delete one and it disappears. Two rules:

- **The filename becomes the caption.** `fitting-a-new-tap.jpg` shows as
  "Fitting a new tap". Use hyphens between words.
- **An optional leading number sets the order.** `01-…`, `02-…` etc. The number
  is stripped from the caption, so rename files to reorder the grid.

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.

### Service & hero photos

The photos on the Home, Services and About pages are hotlinked from
[Unsplash](https://unsplash.com) (free under the
[Unsplash License](https://unsplash.com/license)). To swap in your own, edit the
URLs in [`src/data/services.ts`](src/data/services.ts) and the relevant page.

## Deploying

The site is a static single-page app — build it and upload the `/dist` folder to
any static host.

- **Netlify** – drag-and-drop `/dist`, or connect the repo (build `npm run build`,
  publish `dist`). SPA routing is handled by `public/_redirects`.
- **Vercel** – import the repo; SPA routing is handled by `vercel.json`.
- **GitHub Pages / other** – serve `/dist` and ensure unknown routes fall back to
  `index.html`.

## Contact

- Phone: 07534 821 346
- Email: tony@handytony.co.uk
- Area: East London
