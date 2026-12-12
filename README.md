# Vine45 app (platform shell, Phase 2)

Vite + React shell for the Vine45 LMS rebuild. Streaming-style catalog home,
LMS course view (modules, reading-first lessons, quizzes, completion).
Placeholder curriculum data; no auth yet.

## Run

```bash
cd ~/workspace/wine-lms/app
npm install
npm run dev      # local dev server
npm run build    # production build -> dist/
npm run preview  # serve the production build
```

## Structure

- `src/data/catalog.js` — placeholder catalog (courses → modules → lessons).
  Local stand-in for Supabase tables; components never import it directly.
- `src/data/service.js` — data access seam. Reimplement against Supabase
  queries later; components don't change.
- `src/state/progress.jsx` — completion state in localStorage (demo seed on
  first run). Supabase seam: `progress` table keyed by (user_id, lesson_id).
- `src/state/auth.js` — auth seam, static demo user for the shell.
- `src/pages/Home.jsx` — billboard, Continue learning, Trending Top 5, rows.
- `src/pages/CoursePage.jsx` — LMS course view + lesson pane + quiz block.
- `public/assets/` — real photography from `../design/mockup-images/`.

## Hosting notes

- HashRouter + relative `base: './'` → works on GitHub Pages (project
  subpath or vine45.co custom domain) with no server rewrites.
- Lesson content must move behind Supabase auth before launch — it must not
  ship in the public repo bundle (see `../docs/DECISIONS.md`).

## Remaining wiring

1. GitHub repo + Pages deploy: public `vine45` repo (Elias creates it —
   the GitHub app connection cannot create repositories), then push this
   folder as the repo root. `.github/workflows/deploy.yml` builds and
   deploys to GitHub Pages on every push to `main` (added 2026-12-12,
   build verified locally).
2. Supabase project: auth, courses/modules/lessons/quizzes tables, RLS,
   progress table; reimplement `service.js` / `progress.jsx` / `auth.js`.
3. Real lesson content (placeholder curriculum until commissioned).
4. Video host (Mux vs Cloudflare Stream) for embedded lesson video.
5. Payments (Stripe) for Premium when freemium tiers go live.
