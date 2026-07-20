# Auzi — concept site

A single-file, static luxury concept site for Auzi (hearing-aid jewellery), built by YipLabs.
No build step, no framework — just `index.html`.

## Deploy to Vercel

**Option A — drag & drop (fastest)**
1. Go to <https://vercel.com/new>.
2. Drag this whole folder onto the page (or just `index.html` + `vercel.json`).
3. Click **Deploy**. Done — you get a live `*.vercel.app` URL.

**Option B — from this Git repo**
1. At <https://vercel.com/new>, **Import** this repository.
2. Framework preset: **Other** (it's plain static HTML — leave build & output settings empty).
3. Click **Deploy**.

Either way, the site is served at the root (`your-project.vercel.app/`) because the
entry file is named `index.html`.

## Custom domain (e.g. auzi.hunteryip.com)

In the Vercel project → **Settings → Domains**, add `auzi.hunteryip.com`, then add the
CNAME record Vercel shows you at your DNS provider.

## Notes

- Fonts (Google Fonts) and the GSAP animation library load from CDN over HTTPS — they
  work on any live domain. The scroll animations, the counter-rotating hero mark, and
  the working device concierge all run client-side; there is no server or database.
- Every photo slot is a labelled placeholder plate (e.g. "Campaign film — 16:9",
  "Worn — model shot"). Drop the real photography straight into those `.plate` blocks.
- Respects `prefers-reduced-motion` — all motion is disabled for users who ask for it.
