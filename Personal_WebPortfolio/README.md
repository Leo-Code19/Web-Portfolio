# Computer Engineering Portfolio (React + Vite)

A minimal, black-and-white portfolio for a computer engineering generalist, with separate
**Software** and **Hardware & Electronics** project sections.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the build
```

## Make it yours

Almost everything is in **`src/data/portfolio.js`**:

| What | Where |
|---|---|
| Name, role, headline, email, socials, status | `profile` |
| About text + the 3 focus cards | `about` |
| Tech stack rows | `stack` |
| Software projects | `softwareProjects` |
| Hardware & electronics projects (with `specs`) | `hardwareProjects` |
| Jobs / internships | `experience` |
| Degree + certifications | `education`, `certifications` |

Files you add yourself go in **`public/`**:

- `public/resume.pdf` → the Résumé button (or set `resume: ''` to hide it)
- `public/avatar.webp` → the small round photo in the sidebar (`avatar: ''` shows your initials)
- `public/portrait.webp` → the hero portrait (see below)
- `public/projects/my-board.jpg` → set `image: '/projects/my-board.jpg'` on a project

Also update the `<title>` and description in `index.html`.

To rename, reorder or remove sections, edit `SECTIONS` in `src/App.jsx`. The numbers
(01, 02 …) update automatically.

## Hero portrait (Morning Shades)

The portrait next to your name is the `<morning-shades>` web component in
`src/lib/morning-shades.js`, loaded once in `src/main.jsx`. It follows the site theme on its own:
**light mode** shows a sunrise and drops sunglasses onto your face; **dark mode** shows a night sky
and takes them off.

- To change the photo, replace `public/portrait.webp`. Use a **square** image with a
  **transparent background**, face centred, eyes about 40% from the top, so the sunglasses
  land on your eyes.
- `profile.portrait: ''` in `portfolio.js` hides it.
- Optional: add `switch=""` to the `<morning-shades>` tag in `src/components/Hero.jsx` for a small
  sun/moon switch on the photo itself (it switches only the photo, not the whole site).

## Features

- Fixed sidebar navigation on desktop that highlights the section you're reading; a sticky
  top bar with a full-screen menu on phones and tablets.
- Light / dark / system theme, remembered between visits, with a circular reveal when switching
  (in browsers that support View Transitions).
- Project cards open a details panel (Esc or click outside closes it).
- Hardware cards show a small specs table (MCU, PCB, power …).
- Respects `prefers-reduced-motion` and works with keyboard only.
- Plain CSS in `src/styles/global.css` — no UI framework.

## Deploy

- **Vercel / Netlify:** import the repo; build command `npm run build`, output folder `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, run `npm run build`, and
  publish the `dist` folder (e.g. with the `gh-pages` package or a GitHub Action).

## Credits

The visual language follows the open
[bryl-minimal-design](https://github.com/bryllim/bryl-minimal-design) spec by Bryl Lim (MIT
licence). Fonts: Geist and Geist Mono by Vercel (via Google Fonts).

## 3D layer

Everything 3D is plain JS + CSS (no extra packages) in `src/lib/depth.js`:

- **Dot terrain** (`<DotField />`) — the halftone texture rendered as a rolling 3D wave on a canvas, in the hero and the contact card. It follows the pointer and pauses when off-screen.
- **Tilt** — any element with `data-tilt` (optionally `data-tilt="8"` for the max angle) leans toward the pointer. Used on the portrait, project / focus / education cards and the stats.
- **Portrait stack** — halftone plate behind, framed portrait in front, name tag closest; the scene inside parallaxes with the tilt. The photo is black-and-white to match the site and develops into colour on hover (remove the `.portrait-3d:hover` rule to keep it B&W).
- **Scroll reveal** — cards and rows below the fold swing up in 3D as they enter.

All of it switches off for `prefers-reduced-motion`, and the pointer effects are skipped on touch screens.

## Intro, ID badge & cursor

- **Intro loader** (`src/components/Loader.jsx`) — a short boot sequence that counts to 100 while the portrait and fonts load, then wipes up. It plays once per browser session (remove the `is-loading` lines in `index.html` to turn it off) and never for reduced motion.
- **ICpEP ID badge** — the hero portrait hangs on a lanyard (`src/lib/lanyard.js`). Drag it with the mouse to swing it; tap it on a phone to nudge it. Edit the card text in `profile.idCard` in `src/data/portfolio.js` (set it to `null` for a plain framed portrait).
- **Typing role** — the sidebar types each entry of `profile.roles` in `src/data/portfolio.js`, erases it and types the next, on a loop.
- **Cursor** (`src/lib/cursor.js`) — a crosshair dot + ring that opens into a halftone circle over links and shows a label where an element has `data-cursor="…"` (e.g. `drag`, `open`). Mouse only; touch screens are unaffected.

## Stack chips & certificate images

- **Stack** (`src/components/TechStack.jsx`) — every tool is an IC chip (pin-1 dot, U01-style designator, short symbol, name). Each group scrolls as a conveyor, alternating directions; hover a row to stop it. Change symbols in `stackSymbols`, or drop logo files in `/public/logos/` and map them in `stackLogos` (shown in one colour). Reduced motion shows the chips still.
- **Certifications** — set `image` on each entry in `certifications` (e.g. `'/certs/ccna.jpg'`, landscape works best). Empty shows a placeholder sheet; with an image, clicking it opens a larger view.

## Résumé picker

The hero **Résumé** button opens a picker with three versions (software, embedded, electronics). Visitors choose one, see a preview (desktop), and open or download it — the download is named e.g. `Leomar-Buladaco-Resume-Software.pdf`.
Put the files in `/public` as `resume-software.pdf`, `resume-embedded.pdf` and `resume-electronics.pdf` (or change the paths in `profile.resumes`). Any that are missing show "not uploaded yet".
