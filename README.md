# RZ Sales Intelligence — Frontend

Frontend-only React + TypeScript app built from the RZ Frontend Requirements v0.1.
No backend, no API calls, no mock data: every value is a dash, every chart and table is empty
("Awaiting data integration") until real data is connected.

## Run it

```bash
npm install      # first time (commit the generated package-lock.json, then use `npm ci`)
npm run dev      # http://localhost:5173
```

| Command | Purpose |
|---|---|
| `npm run build` | Type-check and production build |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest (single run) |
| `npm run format` | Prettier |

Node 22 (`.nvmrc`). Put the logo supplied by RZ at `public/assets/rz-logo.png`
(until then a text mark is shown). `.npmrc` sets `legacy-peer-deps=true`; keep it.

## Pages

| Route | Page | Tabs / areas |
|---|---|---|
| `/login` | Login | Sign in, forgot password |
| `/executive` | Executive Overview | 7 KPIs, trend, year vs year, sector, health, concentration, changes, priorities, alerts |
| `/sales` | Sales Performance | Trend toggle, breakdown tabs (region, sector, channel, product, brand), reps, comparison, top/bottom, decomposition, geography, table |
| `/customers` | Customers | Directory, Segmentation (RFM), Risk and Retention |
| `/customers/preview`, `/customers/:customerId` | Customer 360 | Overview, Purchases, Risk and Growth, Recommendations, Feedback |
| `/opportunities` | Opportunities | Weekly Actions, Cross-Selling, Customer Growth |
| `/products` | Products | ABC/XYZ, trend, returns, brands, slow movers, table, details drawer |
| `/models` | Models | M1 to M9 cards, metrics, history and drift, alerts |
| `/admin` | Administration | Users, Mappings, MSL, Settings, Schedule, Audit log, Data Management |
| `/403`, `/404`, `/session-expired` | System pages | |

The active tab is stored in the URL (`?tab=risk`). Filters are stored in the query string too.

## Structure

Pages compose shared components (`src/components`); data comes only through `src/services`
(typed boundaries that return "no data" today); all text lives in `src/locales/en|ar`;
all colors and sizes live in `src/styles/tokens.css`; roles and permissions live in `src/config`.

## Sign-in and roles

The role is decided by the account that signs in; there is no role selector in the interface.
Until the login API exists, `src/services/authService.ts` contains a clearly marked temporary rule:
the role is read from the start of the email (`admin@`, `executive@`, `manager@`, `rep@`, `analyst@`).
The password is never checked or stored. Replace that one object with the real login call; nothing else changes.
Visitors without an account are sent to `/login`. "Remember me" keeps the session across browser restarts.

## Filters

Only filters that change what a page shows are offered (`src/config/filters.ts`). Snapshot views such as the
customer directory and this week's actions have no date range, and Customer 360 shows filters only on the tabs
that use them. Filters are disabled until data is connected, with one note instead of a message on every field.

## Connecting data later

1. Implement the interfaces in `src/services` (analytics, auth, models, export, feedback, admin).
2. In each page, read from the service with `useServiceQuery` and pass `data` and `status` to
   `DataTable`, `hasData` to `ChartCard`, and `value` to `KPICard`.
3. Remove the disabled state on Save, Export and Confirm buttons where the backend supports them.
