# Northfield Builders Co. — Website Template

A clean, fully static single-page website template for a construction company,
built with **Vite + React + TypeScript + Tailwind CSS**. No database, no backend,
no accounts — just a fast, responsive marketing site you can rebrand quickly.

## Getting started

```bash
npm install
npm run dev      # start the local dev server
npm run build    # build for production
```

## How to customize

### 1. Content (text, stats, services, projects, testimonials)

All editable copy lives in **one file**: `src/data/content.ts`.
Change the company name, phone, address, services, projects, and testimonials
there and the whole site updates. Nothing is hard-coded in the components.

### 2. Colors

Brand colors are defined once in `tailwind.config.js` under `theme.extend.colors`:

| Name          | Hex       | Used for                         |
| ------------- | --------- | -------------------------------- |
| `dove`        | `#D8D5CF` | main page background             |
| `cobalt`      | `#10316B` | headers, buttons, accents        |
| `cobalt-dark` | `#0B2350` | button hover states              |
| `ink`         | `#1C1C1E` | body text                        |

Change a hex value there and it updates everywhere (e.g. `bg-cobalt`, `text-ink`).

### 3. Fonts

Headings use **Barlow Condensed**, body text uses **Inter**, both loaded from
Google Fonts in `index.html`. To swap fonts:

1. Update the Google Fonts `<link>` in `index.html`.
2. Update `fontFamily.heading` / `fontFamily.body` in `tailwind.config.js`.

### 4. Images

Images use Unsplash placeholder URLs set in `src/data/content.ts`
(`hero.image`, each `projects[].image`, and `about.image`). Replace those URLs
with your own photos. Keep the descriptive `alt` text accurate for accessibility.

### 5. Connecting the contact form

The contact form is **front-end only** — it validates input and shows a success
message but does not send data anywhere yet. To receive submissions, open
`src/components/Contact.tsx` and follow the `TODO` inside the `handleSubmit`
function. Two easy options:

- **Formspree** — `POST` the form values to your Formspree endpoint.
- **Netlify Forms** — add `data-netlify="true"` to the `<form>` and deploy to Netlify.

## Project structure

```
src/
  data/content.ts        # ← all editable content lives here
  components/            # one file per section
  App.tsx                # assembles the sections in order
  index.css              # Tailwind + base styles
tailwind.config.js       # ← brand colors & fonts
index.html               # ← Google Fonts links
```
