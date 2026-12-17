# Astrum Studios website

Studio site for Astrum Studios: a one-page site with its projects (Realism,
everything-pavlov, routee) and the team. Vite + Svelte 5 + TypeScript, plain
CSS, no UI libraries.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run check    # type-check (svelte-check)
npm run build    # static site in dist/
npm run preview  # serve the built site
```

The build uses a relative base and in-page anchors (`#projects`, `#studio`),
so `dist/` can be dropped onto any static host or subfolder with no rewrites.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` type-checks, builds and publishes `dist/` on every
push to `main`. This folder must be the root of its own GitHub repository for
the workflow to be picked up. One-time setup: in the repo go to
Settings > Pages and set Source to "GitHub Actions".

## Where things are

| What | Where |
|------|-------|
| Team, projects and their links | `src/lib/site.ts` |
| Colours, fonts, shared styles, dark/light tokens | `src/app.css` |
| Home page (hero, projects, studio) | `src/routes/Home.svelte` |
| Nav with theme toggle, footer | `src/lib/Nav.svelte`, `src/lib/Footer.svelte` |
| Theme logic (saved in `localStorage` as `astrum-theme`) | `src/lib/theme.svelte.ts`, plus the inline script in `index.html` |
| Scroll reveal and text scramble | `src/lib/motion.ts` |
| Logo (navy + pale PNGs, switched by theme) | `src/lib/Logo.svelte`, `src/assets/logo-*.png`, favicons in `public/` |

## Adding a project

Add an entry to `projects` in `src/lib/site.ts` (file number, kind, title,
one or two sentence summary, and a link). The home page lists them in order.

## Notes

- Fonts (Doto, Space Grotesk, Space Mono) are self-hosted via @fontsource packages (SIL OFL), bundled into the build. No requests to Google.
- All motion is disabled for visitors with "reduce motion" set.
- The design mockup lives on a Claude Design canvas, not in this folder.

## Licence

GPL-3.0, see `LICENSE`.
