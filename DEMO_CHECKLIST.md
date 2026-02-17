# Client demo checklist – Ally's Gym

Use this before presenting to the client.

## ✅ Before the demo (5 min)

- [ ] **Phone & WhatsApp** – If the client has already shared their number, update:
  - `components/WhatsAppButton.tsx` → `WHATSAPP_NUMBER`
  - `components/Contact.tsx` → `PHONE`
  - `components/StructuredData.tsx` → `telephone`
- [ ] **Run the site** – `npm install` then `npm run dev`. Open on your phone too to show mobile.
- [ ] **Gallery** – If they sent real photos, drop them in `public/gallery/` and point the Gallery component to them; otherwise keep current images and say “we can swap these for your photos.”

## ✅ What’s already strong for the demo

- **Brand match** – Black + yellow + white to match their logo.
- **All sections** – Hero, About, Services, Gallery, Reviews, Contact, Footer.
- **Clear CTAs** – Join Now, Get Directions, Call Now, WhatsApp.
- **Mobile-friendly** – Sticky nav, hamburger menu, responsive layout.
- **SEO-ready** – Title, description, local business structured data.
- **Professional details** – Opening hours, address, membership form, 5.0 rating callout.

## ✅ Talking points for the client

1. “The site matches your logo colours so it feels like one brand.”
2. “Everything is set up for local search: DHA Phase 1, Lahore, gym.”
3. “We can replace the gallery with your own photos and the map with your exact location link.”
4. “WhatsApp and the inquiry form are ready; we’ll plug in your number and any backend you want later.”

## After they say yes

- Get final copy, real phone/WhatsApp, map embed, and gallery images.
- Deploy to Vercel (or their host) and connect the domain.
- Optionally wire the membership form to email or a CRM.
