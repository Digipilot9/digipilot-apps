# Life Planner Apps — Hosted Link Deploy Pack

Prepared 2026-12-09. This folder is ready to drag-drop onto free static
hosting. Each `index.html` is the app file plus a 3-line service-worker
registration just before `</body>` (the app code itself is unchanged),
and each folder has its own `sw.js` for offline use — tested 2026-12-09
in Chromium: all four apps registered their worker and reloaded fully
offline after the first visit.

## What is inside

| Folder | App | Default theme |
|---|---|---|
| `adhd/` | ADHD Life Planner App | Calm Sage |
| `all-in-one/` | All-in-One Life Planner App | Sage |
| `that-girl-os/` | That Girl OS App | Blush |
| `simple-budget/` | Simple Budget App | Sage |

## Why host it

- A local HTML file does not open properly on iPhone (Files shows a preview
  only; data does not save). A hosted `https://` link opens in the browser
  on every phone, can be added to the Home Screen, and works like an app.
- A hosted link has no 2-day expiry (unlike the muse.ai preview links).
  It lasts as long as your hosting account and project exist. Free tiers:
  Cloudflare Pages, GitHub Pages, Netlify.
- The buyer ZIP stays as the backup: if a link ever stops working, the
  buyer still has the file.

## Deploy — Option A: Cloudflare Pages (easiest, drag-drop)

1. Create a free account at cloudflare.com (email + password only).
2. Dashboard → Workers & Pages → Create → Pages → "Direct Uploads".
3. Name the project, e.g. `digipilot-apps`.
4. Drag this whole `life_planner_hosted` folder into the upload box → Deploy.
5. Your links will be:
   - `https://digipilot-apps.pages.dev/adhd/`
   - `https://digipilot-apps.pages.dev/all-in-one/`
   - `https://digipilot-apps.pages.dev/that-girl-os/`
   - `https://digipilot-apps.pages.dev/simple-budget/`

## Deploy — Option B: GitHub Pages

1. Create a free GitHub account, make a public repo, e.g. `digipilot-apps`.
2. Upload this folder's contents to the repo (web upload works, no git needed).
3. Repo → Settings → Pages → Source: Deploy from a branch, branch `main`,
   folder `/ (root)` → Save.
4. Links will be `https://<username>.github.io/digipilot-apps/adhd/` etc.

## How the buyer gets the link

- Do NOT put the live link in the public Etsy listing: anyone with the link
  can open the app (there is no login/paywall on a static page). Give the
  link to the buyer after purchase — e.g. in the instruction guide's
  Download button, or in an Etsy message — and keep the ZIP as the delivery.
- Each buyer's data still stays in their own browser, on their own device.
  Nothing is shared between buyers.

## Honest limits (same as the apps themselves)

- No account, no login, no cloud sync, no bank sync, no bill reminders.
- Offline use after the first visit works via the included `sw.js` in
  each app folder (cache-first, one file per app). It only works on the
  hosted https link, not on the file:// copy in the ZIP.
- If the hosting account or project is ever deleted, the links stop — the
  ZIP in the buyer files is the fallback.
