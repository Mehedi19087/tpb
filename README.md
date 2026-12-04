# TPB News — দ্য পলিটিক্যাল ব্রিফ (The Political Brief)

A Vite, React, React Router, and Tailwind CSS frontend for **TPB News (দ্য পলিটিক্যাল ব্রিফ — The Political Brief)**, an independent Bangla political and national news portal.

## Features

- Bold **TPB Crimson & Obsidian** editorial newsroom design with the official TPB News masthead.
- Sticky navigation with all 12 TPB News categories plus Photo Gallery, Video Gallery, and Archive Calendar.
- Dismissible **Breaking News Ticker** (`ব্রেকিং নিউজ`) with pause-on-hover.
- Complete news portal experience: Home, Category, Article Reader (with AI summary & audio playback), Search/Archive, Today's News, Calendar Archive, Photo Gallery, Video Gallery, Info pages, and Admin Dashboard (`/admin/*`).
- Dynamic Editorial Board in the footer with TPB News fallback entries.
- Connected to the existing Django `newspaper` API for public news, editorial workflows, authentication, and analytics.

## Run Locally

Use Node.js 22.12 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static hosting on Vercel

Use the **Vite** framework preset. `npm run build` generates the static site in `dist/`. The checked-in `vercel.json` serves the SPA for direct page links and forwards news and account requests to Django, including the trailing slash the API expects. All frontend pages run in the browser.

- To change the Django origin on Vercel, update the API rewrite destinations in `vercel.json`. Locally, set `NEWS_API_BASE_URL` to change the Vite proxy target.
- Set `VITE_NEWS_TENANT_SLUG` only when using a tenant other than `tpb`. Set `VITE_SITE_URL` when changing the site's canonical origin.
- Other static hosts can use equivalent SPA and API rewrites. For a CORS-enabled API on another origin, set `VITE_NEWS_API_BASE_URL` at build time.

Article titles and social metadata update when the browser loads the article. Crawlers that read the initial HTML get the site's default metadata.

## Verification Commands

```bash
npm test
npm run lint
npm run build
npm start
```

`npm start` previews the production build locally.
