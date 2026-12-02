# TPB News — দ্য পলিটিক্যাল ব্রিফ (The Political Brief)

A modern Next.js and Tailwind CSS frontend for **TPB News (দ্য পলিটিক্যাল ব্রিফ — The Political Brief)**, an independent Bangla political and national news portal.

## Features

- Bold **TPB Crimson & Obsidian** editorial newsroom design with the official TPB News masthead.
- Sticky navigation with all 12 TPB News categories plus Photo Gallery, Video Gallery, and Archive Calendar.
- Dismissible **Breaking News Ticker** (`ব্রেকিং নিউজ`) with pause-on-hover.
- Complete news portal experience: Home, Category, Article Reader (with AI summary & audio playback), Search/Archive, Today's News, Calendar Archive, Photo Gallery, Video Gallery, Info pages, and Admin Dashboard (`/admin/*`).
- Dynamic Editorial Board in the footer with TPB News fallback entries.
- Connected to the Django `newspaper` multi-tenant backend via `NEWS_API_BASE_URL` (configurable for Railway or Coolify) and `NEWS_TENANT_SLUG=tpb`.

## Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification Commands

```bash
npm test
npm run lint
npm run build
```
