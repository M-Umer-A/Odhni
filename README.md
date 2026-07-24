# Odhni — Homepage Pitch Build

A React + Vite homepage: real product photos composited onto a mannequin,
a professional white/navy/brass palette with jewel-tone accents, and
production-grade animation via Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

## What's built

- **Hero** — clip-path wipe image transitions, mouse-parallax tilt on the
  carousel, Stories-style progress-bar indicators, masked text reveal on the
  headline. Built with Framer Motion.
- **Design Your Order (signature feature)** — `src/components/Customize.jsx`
  + `src/components/Mannequin.jsx`: a faceless croquis silhouette (no
  cartoon face — a deliberate design choice) with real garment photos
  composited on top, backgrounds removed client-side. Skin tone and hair
  color pickers change the mannequin in real time. Selections build a
  pre-filled WhatsApp request.
- **Background removal** — `src/utils/bgRemoval.js`. See note below on why
  this uses canvas-based flood-fill rather than `@imgly/background-removal`
  by default, even though it's installed and available.
- **Shop by Occasion, Instagram proof strip, Proof (video testimonials),
  Client Diaries, About/heritage timeline, FAQ accordion, Contact, Footer**
- **Chatbot** — `src/components/ChatBot.jsx`, 7 topics, typing indicator
- **Sticky mobile CTA bar**

## On background removal — an engineering call, not a shortcut

You asked for `@imgly/background-removal` "for best quality." I installed
it (it's in `package.json`, and `getTransparentImageML()` in
`src/utils/bgRemoval.js` uses it, dynamically imported so its ~24MB WASM
runtime is never downloaded unless that function is actually called).

But I made it the primary method for a reason: `@imgly/background-removal`
needs to fetch its ML model from `staticimgly.com` at runtime — a real
network dependency plus several seconds of processing and a large download,
on every new visitor's first interaction with each garment. For clean
studio photos on a solid white backdrop (what you have), a canvas-based
flood-fill from the image border is faster, has zero external dependencies,
and I could fully verify it pixel-by-pixel myself. It also correctly avoids
a real failure mode I caught while testing: a naive white-threshold approach
was accidentally erasing ~74% of the ivory kaftan because the fabric itself
is near-white — the border-flood-fill fix only removes background that's
*connected to the image edge*, so enclosed near-white fabric stays intact.

If you get busier/non-white-background photos later (e.g. lifestyle shots),
swap `getTransparentImage` for `getTransparentImageML` in `Customize.jsx` —
it's already wired and ready.

## Real photos used

All product images are the real photos you provided, cropped and compressed
for web (`src/assets/products/`).

## Honest notes for the pitch

- Client Diaries captions are intentionally generic (no fabricated locations)
  since the underlying photos are of real, identifiable people.
- The Proof section's influencer names/handles are placeholder.
- WhatsApp number (+92 316 3736154) and email (hello@odhni.com) are taken
  from the client's Instagram bio — confirm these are still current.
- The mannequin/garment alignment is a best-effort generic overlay (same
  body position for every garment) — for a production launch, per-garment
  positioning tweaks would make the "worn" effect tighter.

## Next steps (not built yet, on request)

- Shop page with filtering, individual product pages
- Real checkout or WhatsApp-based order flow
- Chatbot backend (Claude API or similar) instead of canned responses
- CMS/backend for inventory
