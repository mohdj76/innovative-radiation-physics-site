# Innovative Radiation Physics — Website

A minimal React (Vite) site ready for deployment.

## Quick start
```bash
# Install deps
npm install
# Run locally
npm run dev
# Build for production
npm run build
# Preview build
npm run preview
```

## Configure the contact form
1. Create a free form at https://formspree.io (Email delivery).
2. Copy your Formspree form ID (looks like xwkgjvye).
3. In `src/App.jsx`, replace:
```js
const FORMSPREE_FORM_ID = "YOUR_FORMSPREE_ID";
```
with your actual ID.

## Deploy (Vercel)
1. Create a free account at https://vercel.com
2. New Project → Import this folder (from GitHub or upload).
3. Framework: **Vite**. Build command: `vite build` (auto). Output dir: `dist` (auto).
4. Deploy. Done.

## Notes
- PDF is in `/public/capabilities_statement.pdf` and is linked from the hero.
- UEI/CAGE placeholders: update text in footer in `src/App.jsx`.
