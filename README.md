# Interactive Wall Calendar Component

A polished, fully responsive wall calendar built with **Next.js 16**, **TypeScript**, and **date-fns** — developed as part of a frontend engineering assessment.

---

## Live Demo

> [Deploy to Vercel (see below) and paste the URL here.](https://calendar-app-khaki-five.vercel.app/)

---

## Features

### Core Requirements ✅
- **Wall Calendar Aesthetic** — Physical wall-calendar look with spiral binding, hero photography, and a 7-column date grid
- **Day Range Selector** — Click a start date, then an end date; clear visual states for start, in-range, and end. Third click resets the selection. Includes a hover preview of the range before confirming.
- **Integrated Notes Section** — Always-visible notes panel with lined-paper styling. Notes are scoped to the month, a selected date range, or a single day — automatically switching context as you interact.
- **Fully Responsive Design** — Three distinct layouts: mobile (stacked with tab switcher), tablet (two-panel), and desktop (three-panel: hero | calendar | notes)
- **Data Persistence** — All notes survive page refresh via `localStorage` with versioned key (`cal_notes_v1`)

### Creative Extras 🚀
- **Dynamic Theme Switching** — Each month has a hand-picked color palette (matching the hero photo mood) applied as CSS custom properties. The entire UI accent color — calendar highlights, note header, range fills — transitions smoothly as you navigate months.
- **Holiday Markers** — 18 Indian public holidays + major international days are displayed directly on the calendar grid as emoji indicators (🇮🇳 Republic Day, 🎄 Christmas, 🪔 Diwali, etc.) with tooltips showing the holiday name.
- **Page-Flip Animation** — Month navigation triggers a 3D perspective page-flip effect on desktop.
- **Range Hover Preview** — After selecting a start date, hovering shows a live preview of what the range will look like before you click.
- **Autosave with Indicator** — Notes are saved 600ms after you stop typing (debounced), with a "✓ Saved" confirmation badge.
- **Keyboard Navigation** — `←` / `→` arrow keys navigate months. `Escape` clears the selection.
- **Hero Image Crossfade** — Smooth opacity crossfade between monthly hero images on navigation.
- **Mobile Holiday Legend** — On mobile, a scrollable "This month" card shows all holidays for the current month.

---

## Tech Choices

| Decision | Choice | Reason |
|---|---|---|
| Framework | Next.js 16 (App Router) | `next/image` for optimised hero images, easy Vercel deployment |
| Language | TypeScript 5 | Catch date/state bugs at compile time |
| Styling | Inline styles + CSS custom properties | No class-name collisions; dynamic theming via `document.documentElement.style.setProperty` without runtime overhead |
| Date library | date-fns v4 | Tree-shakeable, immutable, excellent interval utilities |
| State | `useState` + `useCallback` in a custom hook | No external state library needed for this scope; keeps the bundle light |
| Persistence | `localStorage` | Fully client-side, no backend required per spec |
| Fonts | Playfair Display + DM Sans | Playfair gives the editorial/print feel; DM Sans is clean and legible at small sizes |

**Why no Framer Motion / external animation library?** The page-flip and crossfade effects are achievable with pure CSS `@keyframes` and `transition`, keeping the bundle under budget without a heavy animation dependency.

**Why no ColorThief?** Instead of extracting colors at runtime (which requires a CORS-safe image proxy and adds ~10KB), each month has a hand-curated palette in `constants/mockImages.ts` that is guaranteed to match the image mood. Zero runtime cost, zero flash.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

### Production build
```bash
npm run build
npm start
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout, Google Fonts, metadata
│   ├── page.tsx            # Entry point
│   └── globals.css         # CSS custom properties, keyframes
├── components/calendar/
│   ├── InteractiveCalendar.tsx   # Root component; responsive layout switcher
│   ├── HeroPanel.tsx             # Hero image with crossfade + nav buttons
│   ├── CalendarGrid.tsx          # 7-column grid, range logic, holidays
│   └── NotesSection.tsx          # Lined-paper notes with autosave
├── constants/
│   ├── mockImages.ts             # 12 Unsplash images + per-month palettes
│   └── holidays.ts               # 18 holidays with emoji + month/day
└── hooks/
    └── useCalendarState.ts       # All state: view, range, notes, theme
```

---

## Deploying to Vercel

1. Push to a public GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework preset: **Next.js** (auto-detected)
4. Click **Deploy** — no environment variables needed

---

## Known Limitations

- Range selection cannot currently span across months (selecting a range that starts in April and ends in May requires two separate notes)
- Holiday list is manually curated and hardcoded; a future version could use a public calendar API
- No dark mode (deferred to v2 per PRD)
- Notes are stored in `localStorage` — clearing browser data removes them

---

## Documents

- [`PRD_Interactive_Calendar_Component.docx`](./PRD_Interactive_Calendar_Component.docx) — Product requirements
- [`TRD_Interactive_Calendar_Component.docx`](./TRD_Interactive_Calendar_Component.docx) — Technical architecture

These documents were written *before* coding to clarify the feature scope and design architecture decisions.

---

*Built with ❤️ for the Internship Frontend Engineering Challenge*
