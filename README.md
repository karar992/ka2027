# JAMEELA 2027

A mobile-first Arabic Iraqi New Year surprise site built with React, TypeScript, Vite and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The deployable static output is generated in `dist/`. Deploy that folder to Cloudflare Pages, Netlify, or GitHub Pages.

## Customize

Edit `src/config.ts` to change the recipient name, YouTube video ID, surprise-card copy, hidden notes, floating phrases, and heart-game notes. The full main letter is in `src/App.tsx` in the `letter` array.

## Music

The site embeds the supplied YouTube video (`6eRqQImINlU`) using the official YouTube privacy-enhanced embed host. Playback is attempted after the visitor taps the opening button. Browser and YouTube playback restrictions can still prevent autoplay; the YouTube link is provided as a fallback.

## Notes

No backend or secret API keys are required. The site respects `prefers-reduced-motion`. External Google Fonts and YouTube require an internet connection.
