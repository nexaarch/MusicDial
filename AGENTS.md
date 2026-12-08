# Soulgeet

Single-page React demo: React 19 + Vite 8 + TypeScript 5.9. No backend, auth, or payments — all state lives in the browser.

## Commands

- `npm run dev` — Vite dev server on port 5173 (`vite.config.ts`).
- `npm run typecheck` — `tsc -b --pretty false`.
- `npm run build` — `tsc -b && vite build`; outputs `dist/`.
- No linter and no test runner are configured. Verification = typecheck + build; `package-lock.json` is committed, so use `npm install` to keep it in sync.
- `tsconfig.json` is `strict` with `noUnusedLocals` and `noUnusedParameters`: unused imports/vars fail typecheck.

## Wiring

- `index.html` → `src/main.tsx` → `src/App.tsx`. `App` owns all app state and passes it through `AppContext` (`src/app-context.ts`); components read it via `useApp()` and never fetch data themselves.
- Pages are selected by the `pages` map in `src/App.tsx`, keyed by route name. Adding a page means touching that map, the document-title map in `App.tsx`, and the router's `RouteName`/`allowed` list.
- Routing is a hand-rolled hash router in `src/router.ts` (no react-router). URLs look like `#/`, `#/coaches?q=jazz&instrument=Piano`, `#/coach/<id>`, `#/bookings`, `#/onboard`, `#/signin`, `#/workshops`. Unknown routes fall back to `home`. `navigate()` only sets `window.location.hash`.
- `Explorer` copies URL query params into state once on mount; changing the hash query while already on `/coaches` will not reset its filters.
- Shared UI primitives live in `src/components/ui.tsx`; there is no CSS framework — all styling is in `src/styles.css` using CSS custom properties. Use the `cn()` helper from `src/utils.ts` for conditional class names and `lucide-react` for icons.

## Persistence gotchas

- `src/storage.ts` (`db`) is the only localStorage access point. Keys are versioned: `musicdial.coaches.v1`, `musicdial.bookings.v1`, `musicdial.workshops.v1`, `musicdial.user.v1`. Clear these to reset app state. Storage errors are swallowed; the app falls back to in-memory/seed data.
- Seed data is in `src/data.ts`. `seedCoaches()` generates `availability` relative to today (next 14 days) but `getCoaches()` caches the result in localStorage on first load — seeded coach slots go stale over time. Clear `musicdial.coaches.v1` to regenerate them.
- Dates are `YYYY-MM-DD` strings built at local noon (to avoid timezone shifts) and displayed with `en-GB` formatting; availability times are 24-hour `HH:MM` strings, converted to AM/PM only by `formatTime()` in `src/utils.ts`.

## Product behavior to preserve

- Global `Ctrl/Cmd+K` navigates to `/coaches?focus=1`; the Explorer auto-focuses its search when `focus=1` or `q` is present in the hash query.
- `coach.price` is the 45-minute rate; booking prices are derived in `src/components/Profile.tsx` with duration factors 30m=0.75, 45m=1, 60m=1.35.
- Coaches added through `/onboard` get `generateAvailability(id)`, `verified: false`, `rating: 5`, and are prepended to the directory. Bookings are appended via `addBooking()` in `App.tsx` and marked `confirmed`; cancellation flips status to `cancelled` rather than deleting the record.
