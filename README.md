# Clean Tamil Nadu Confluence 2027: website

React site for the Clean Tamil Nadu Confluence, built with Vite, React Router, Framer Motion, GSAP, Lenis and Three.js.

## Run it on your computer

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Admin panel

Open `/admin` (for example http://localhost:5173/admin) and log in with the admin password. It works with the existing event backend (the Google Sheet behind `/api/call`), so everything already there carries over.

| Section | What you can do |
|---|---|
| Registrations | Totals, check-ins per day, counts by form, search and filter every registration, change a status (this emails the person), download CSV |
| Speakers, Agenda, Partners, Announcements | Add, edit, hide or delete entries; upload photos and logos |
| Settings | Event name, dates, venue, contact email, deadlines and other details used across the site and in emails |

Desk staff use `/checkin` with the staff PIN. Scanning a QR pass opens it with the pass filled in.

The public site reads the same content live from `/api/content`: the agenda, speakers, announcements, partners and event details update within about 30 seconds of a change. If the server can't be reached, it falls back to the built-in data in `src/data/`.

**Where `/api` goes**
- `npm run dev` forwards `/api` to the live site (set in `vite.config.js`). That is real data, so changes you make while developing are live.
- On Vercel, `vercel.json` forwards `/api` to `https://resummit-three.vercel.app`. If you later move the backend functions into this project, remove that rewrite.

## Photos

The photos come from Unsplash (free to use under the Unsplash License). Download them once into `src/assets/photos/`:

```bash
npm run photos
```

Run it again any time; it skips photos already downloaded (add `--force` to re-download). `src/assets/photos/CREDITS.md` lists where each one came from.

To use your own photo instead, save it as a `.webp` file with the same name in `src/assets/photos/` (for example `h-about.webp`). Any photo that's missing is simply left out, so the site always builds.

| Photos | Where they appear |
|---|---|
| `intro` | Home, beside "A summit on the things every citizen sees every day" |
| `x-*` | Home, on the Explore cards |
| `g-*` | Home, the moving gallery |
| `h-*` | Top of each inner page |
| `c-*` | Contest cards (Cleanathon and Plastathon use `g-sorting` and `g-planters`) |
| `g-bins`, `g-sweeping`, `g-bales` | Green Expo categories |

## Build for the web

```bash
npm run build
```

The finished site is written to `dist/`. Upload that folder to any static host.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

`vercel.json` sends every address to the app, so links like `/agenda` work when opened directly or refreshed.

## Where to change things

| To change | Edit |
|---|---|
| Dates, venue, email, menu, figures, pillars, goals, halls, partners, FAQ, registration options | `src/data/site.js` |
| Agenda sessions | `src/data/agenda.js` |
| Contests and their rules | `src/data/contests.js` |
| Registration form links | `REG` in `src/data/site.js` |
| Colours, fonts, spacing | `src/styles/global.css` (variables at the top) |
| Page content and layout | `src/pages/*.jsx` |
| Header, footer, shared blocks | `src/components/` |
| The 3D sunrise on the Home page | `src/three/sunrise.js` |
| Logos, monument and boat images | `src/assets/` |
| Which photo goes where, gallery captions | `src/data/photos.js` |
| Admin panel screens | `src/admin/` |
| Backend calls, live content | `src/lib/api.js`, `src/lib/content.jsx` |

## How it is put together

- `src/App.jsx`: routes, page transitions (Framer Motion) and the magnetic buttons.
- `src/components/Page.jsx`: wraps each page; sets the title, resets scroll and runs its animations.
- `src/hooks/usePageMotion.js`: the scroll reveals, masked headings, counters and stacking cards (GSAP + ScrollTrigger).
- `src/components/SmoothScroll.jsx`: smooth scrolling (Lenis) shared by the whole app.
- `src/components/Hero.jsx` and `src/three/sunrise.js`: the Home page 3D scene. It loads only on the Home page and is fully cleaned up when you leave it.

Animations switch off for visitors who have "reduce motion" turned on in their device settings.
