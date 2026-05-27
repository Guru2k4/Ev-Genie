# ⚡ EV Genie – Next.js + Tailwind CSS

> Endless Energy. Limitless Future.

Modern production-ready website for **EV Genie**, converted from plain HTML/CSS/JS to **Next.js 15 + Tailwind CSS**.

---

## 🚀 Tech Stack

| Tech | Purpose |
|---|---|
| **Next.js 15** | App Router, SSG, Image Optimization |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Smooth animations |
| **Lucide React** | Icons |

---

## 📁 Folder Structure

```
evgenie-next/
│
├── app/
│   ├── components/
│   │   ├── ThemeProvider.tsx   ← Dark/Light theme context
│   │   ├── ThemeToggle.tsx     ← Floating theme toggle button
│   │   ├── Navbar.tsx          ← Responsive navigation
│   │   ├── Hero.tsx            ← Hero section
│   │   ├── Services.tsx        ← 8 service cards
│   │   ├── Brands.tsx          ← 7 brand logos
│   │   ├── About.tsx           ← About section
│   │   ├── Testimonials.tsx    ← Customer reviews
│   │   ├── Booking.tsx         ← Booking form + validation
│   │   ├── Contact.tsx         ← Contact + Google Map
│   │   └── Footer.tsx          ← Footer
│   │
│   ├── lib/
│   │   └── data.ts             ← All content data
│   │
│   ├── globals.css             ← Global styles + animations
│   ├── layout.tsx              ← Root layout + SEO metadata
│   └── page.tsx                ← Main page assembly
│
├── public/
│   ├── logo.png                ← EV Genie logo
│   ├── logo-chetak.png
│   ├── logo-vida.png
│   ├── logo-ampere.png
│   ├── logo-gaura.png
│   ├── logo-okinawa.png
│   ├── logo-revolt.png
│   └── logo-pureev.png
│
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## ✨ Features

- 🌙 Dark / ☀️ Light theme with `localStorage` persistence
- 📱 Fully responsive — Mobile, Tablet, Desktop
- ⚡ Next.js Image optimization (WebP, lazy loading)
- 🔍 SEO meta tags (title, description, Open Graph)
- 📅 Booking form with client-side validation
- 📍 Google Maps embed (Udumelpet, Tamil Nadu)
- 🎨 Smooth hover animations on all cards
- 🏷️ Gaura-only badge on Firmware service
- ⭐ Testimonials section
- 🔋 Animated hero logo (float effect)

---

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🚀 Deploy to GitHub Pages

```bash
# Build static export
npm run build

# Deploy the `out/` folder to GitHub Pages
```

Or deploy instantly to **Vercel**:
```bash
npx vercel
```

---

## 📞 Contact

| | |
|---|---|
| 📍 Location | Udumelpet, Tamil Nadu |
| 📞 Phone | +91 86800 95000 |
| 💬 WhatsApp | +91 86800 95000 |
| 📧 Email | evgenie.service@gmail.com |

---

© 2025 EV Genie. All rights reserved.
