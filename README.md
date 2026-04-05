# CashEmpire — Finance Dashboard (Assignment)

A front-end–only personal finance dashboard branded **CashEmpire**. Ledger amounts are stored in **USD**; the UI converts for display using live FX (Frankfurter API with static fallback). Includes charts, transactions with filters, simulated RBAC, insights, dark mode, CSV export, and `localStorage` persistence.

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173`).

```bash
npm run build   # production bundle
npm run preview # serve dist locally
```

## Tech choices

- **React 19 + TypeScript + Vite** — fast local dev and a small, modern toolchain.
- **Tailwind CSS v4** (`@tailwindcss/vite`) — theme tokens for the vault / gold palette and responsive layout.
- **Zustand + `persist` middleware** — transactions, role, and theme are stored in a single store; `transactions`, `role`, and `theme` rehydrate from **localStorage** (filters stay session-only by design).
- **Recharts** — balance trend (time series) and categorical spend donut.
- **Framer Motion** — section enters, modal, and decorative micro-interactions.
- **react-joyride** — first-visit guided tour; completion key `cash-empire-product-tour-complete` in `src/productTour/storage.ts`. Steps in `src/productTour/steps.tsx`; wrap app with `ProductTourProvider` (`src/main.tsx`).

## Features mapped to the rubric

| Requirement | Where it lives |
| --- | --- |
| Summary cards (balance, income, expenses) | `SummaryCards.tsx` (+ savings rate card) |
| Time-based chart | `BalanceTrendChart.tsx` (running balance after each line) |
| Categorical chart | `SpendingBreakdownChart.tsx` (expense-only donut + legend) |
| Transactions list (date, amount, category, type) | `TransactionsSection.tsx` |
| Filter / search / sort | Search box, category + type filters; clickable column headers for date/amount |
| Role-based UI (viewer vs admin) | `RoleSwitcher.tsx` + conditional controls in `TransactionsSection.tsx` / `TransactionModal.tsx` |
| Insights | `InsightsPanel.tsx` (top category, month-over-month mock, rolling totals) |
| State management | `src/store/financeStore.ts` |
| Empty states | Charts + transaction table show friendly copy when there is nothing to show |
| Responsiveness | Single-column stacks on small screens; charts scroll horizontally inside the table container |
| Optional extras | Dark mode toggle, animations, CSV export, persistence |

### Simulated roles

- **Viewer** — can explore everything but cannot add or edit rows (the UI shows a dashed hint instead of the primary CTA).
- **Branch admin** — unlocks **Add transaction** and per-row **Edit**, persisting changes in memory + localStorage.

This is a **front-end simulation** only; there is no backend or real authentication.

## Data & assumptions

- Mock ledger: `src/data/seed.ts` (25+ rows across 2026 with mixed income/expense categories).
- **Opening balance** constant (`OPENING_BALANCE`) seeds the balance trend before the first transaction.
- Insights that reference “this month” use the viewer’s real clock (`Date`)—reasonable for a demo; adjust seed dates if you want every insight to align with a fixed academic calendar.

## Project structure (high level)

```text
src/
  components/        # UI sections (header, charts, table, modal, …)
  store/             # Zustand finance store + persistence
  data/seed.ts       # Mock transactions + category list
  lib/               # Formatting, filtering, analytics, CSV export, date helpers
  types.ts           # Shared TypeScript models
```

## Evaluation notes (for reviewers)

- **Design / creativity**: Distinct “vault” brand, Fraunces + DM Sans pairing, gold accents, animated SVG hero, emoji markers for scanability.
- **Technical quality**: Typed models, analytics pure functions, store mounted with hydration-safe theme application in `App.tsx`.
- **Not production banking software** — copy and “FDIC-style flair” lines are decorative; numbers are fictional.

---

Built for an academic frontend exercise — have fun exploring, and toggle dark mode before your screen recording. 🏦✨
