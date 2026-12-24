# GR Stack & Strategy — React + Vite + TypeScript

A modular, brand-kit-faithful interactive website built for **GR Stack & Strategy** (Jhansi, Uttar Pradesh · `@gr.stats`).

## What's Inside

- **Stack:** React 19 + Vite 6 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + GSAP 3.13 (`ScrollTrigger`, `Flip`, `@gsap/react`) + Lenis + Three.js + Lucide Icons.
- **Exact Butter & Olive Brand Kit:** `#4A5320`, `#F8E9A6`, `#E88350`, `#BBCB7C`, `#F6B95C`, `#2B3010`, `#565A36`, `#E2CF80`, `#A3301B` (form errors only), `Space Grotesk` + `Inter` + `Noto Sans Devanagari`, double-ring focus outlines, rounded `12px`/`24px`/`full`, 12-col `1296px` grid, 12 rounded-stroke icons, and 3-dot browser window framing.
- **True Extruded 3D GR Mark (`HeroScene3D.tsx`):** Built with `THREE.Shape` + `THREE.Path` dot cutouts and the **unfilled negative-space R cursor arrow**, animated custom GLSL grain shader backdrop, pointer parallax, scroll reaction, capped DPR `[1, 2]`, and automatic 2D fallback when WebGL is disabled.
- **Auto Dot-Dropping Logo (`GRMark.tsx`):** Removes the 3 browser dots automatically when `width < 80px` (also applied to `public/favicon.svg`).
- **Live "GR Studio" Customizer Drawer:** Switch between **Olive / Butter / Terracotta** themes, **English ↔ हिंदी**, **Full / Subtle / Reduced** motion, toggle **3D / Custom Cursor / Paper Grain**, and copy your favorite defaults straight into `src/config/siteConfig.ts`.
- **Interactive Demos & Conversion Tools:**
  - Video-inspired pinned center-split curtain scrollytelling across **Websites**, **Apps & CRM**, and **AI Tools** (`StoryChapters.tsx`).
  - Asymmetric Bento cards with **working interactive mini widgets**: viewport width slider, live rotating order feed, AI voice greeting waveform, and clickable WhatsApp chat bubbles (`ServicesBento.tsx`).
  - **GSAP `Flip` filter tabs**, pagination circles, **Desktop/Phone preview toggle**, and Case Study modal (`WorkShowcase.tsx`).
  - **ScrollTrigger-scrubbed SVG constellation** process map (`ProcessConstellation.tsx`).
  - **Live Quotation Slip Builder** with page slider, add-ons, instant ₹ breakdown, **Print / Save as PDF** (`@media print` GR slip), and pre-filled **WhatsApp** link (`PricingAndQuote.tsx`).
  - **Brand System Proof Explorer:** Live contrast pair checker (pass vs banned), `<80px` logo dot-drop slider, Business Card & Certificate previews (`BrandProofStrip.tsx`).
  - **Validated Inquiry Form** with Alert Red `#A3301B` email error, multi-select checkboxes, project radios, and live Hindi toggle (`ContactBrief.tsx`).

## Quick Start (Windows / macOS / Linux)

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build & Deploy (Vercel / Netlify)

```bash
npm run build
npm run preview
```

Push this folder to GitHub and import it in **Vercel** (`vercel.json` is pre-configured for SPA routing) or **Netlify** with build command `npm run build` and output directory `dist`.

## Customize in One File

Open **`src/config/siteConfig.ts`** to edit:
- Team phone, WhatsApp number, email, and handle (`brand` & `teamLead`)
- Default theme, language, motion, 3D, cursor, and grain flags (`defaults`)
- Pricing plans, yearly upkeep, extra page rate, and add-ons (`pricing`)
- Sample portfolio cards (`projects`) — replace with live client URLs & quotes anytime
- Process steps, testimonials, FAQs, and positioning points

Edit **`src/i18n/translations.ts`** to adjust any English or Hindi headline/label.
