# Ally's Gym – Official Website

Modern, energetic profile website for **Ally's Gym** in DHA Phase 1, Lahore. Built with Next.js (App Router), Tailwind CSS, and Framer Motion.

## Features

- **Rock-style UI** – Black & yellow theme, bold typography, high-energy feel
- **Responsive** – Mobile-first, works on all devices
- **Sections** – Hero, About, Services, Gallery, Reviews, Location & Contact
- **Sticky navbar** – With smooth scroll and mobile menu
- **WhatsApp floating button** – Quick contact
- **Membership inquiry form** – Optional lead capture
- **SEO** – Meta tags, local business structured data
- **Vercel-ready** – Deploy with one click

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** (icons)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before Going Live

1. **WhatsApp** – Update `WHATSAPP_NUMBER` in `components/WhatsAppButton.tsx` (e.g. `923001234567`).
2. **Phone** – Update `PHONE` in `components/Contact.tsx`.
3. **Google Map** – Replace the iframe `src` in `components/Contact.tsx` with your gym’s exact Google Maps embed URL.
4. **Structured data** – In `components/StructuredData.tsx`, set the correct `url`, `telephone`, and `geo` if needed.
5. **Gallery** – Swap placeholder image URLs in `components/Gallery.tsx` for real gym photos (or keep Unsplash for demo).

## Push to GitHub

Repo: [https://github.com/hrmughal35/allysgym2](https://github.com/hrmughal35/allysgym2)

**Option A – run the script (PowerShell, from project folder):**
```powershell
.\push-to-github.ps1
```

**Option B – run manually:**
```bash
git init
git remote add origin https://github.com/hrmughal35/allysgym2.git
git add .
git commit -m "Initial commit: Ally's Gym website"
git branch -M main
git push -u origin main
```

## Build & Deploy

```bash
npm run build
npm start
```

Deploy to [Vercel](https://vercel.com): connect the repo and deploy.

## License

Private – Ally's Gym.
