# Rspace Infotech Pune — Official Website

Modern, production-ready website for **Rspace Infotech** (IT Training & Placement Institute, Katraj, Pune).

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | **Next.js 14** (App Router) |
| Language | **TypeScript** |
| UI | **React 18** |
| Styling | **Tailwind CSS 3** (advanced utilities, custom design tokens) |
| Animation / Icons | Framer Motion ready · Lucide React |
| Deployment | **Vercel** (zero-config) |

## Features

- Responsive sticky header + mobile menu
- Hero slider (auto-rotate + dots + arrows)
- Course pages: AWS, Azure, DevOps, Automation, Backend, SQL
- Full Data Engineering tech-stack page
- Contact page with hours, WhatsApp & phone
- Scroll progress bar
- SEO metadata on every page
- 100% static-friendly / edge-ready for Vercel

## Quick Start

```bash
# 1. Install
npm install

# 2. Run locally
npm run dev
# → http://localhost:3000

# 3. Production build
npm run build
npm start
```

## Deploy to Vercel

### Option A — CLI
```bash
npm i -g vercel
vercel
```

### Option B — GitHub
1. Push this folder to a GitHub repository
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repo → Deploy (framework preset: Next.js)

### Option C — Drag & Drop
Zip the project (after `npm install` is optional) and use Vercel dashboard “Add New Project”.

## Project Structure

```
rspace-infotech/
├── public/               # static assets (logos, banners)
├── src/
│   ├── app/              # App Router pages
│   │   ├── page.tsx      # Home
│   │   ├── about/
│   │   ├── courses/
│   │   ├── automation/
│   │   ├── future-technology/
│   │   ├── genius/
│   │   └── contact/
│   ├── components/       # Header, Footer, HeroSlider, etc.
│   └── lib/              # shared data
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

## Contact (from site content)

- **Phone:** +91 9405511476  
- **Email:** info@rspaceinfotech.com  
- **Address:** Katraj, Pune – 411046  
- **Hours:** Mon–Sat 09:00–17:00  

---

# rspace-2-
# rspace
© 2016 Rspace Infotech — All Rights Reserved.
