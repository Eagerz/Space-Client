# Tally — Privacy-first personal finance

A modern, responsive personal finance app for tracking expenses, budgets, and insights. All data stays on your device via IndexedDB (with LocalStorage fallback). No account or backend required.

## Features

- **Transaction tracker** — Log income/expenses with amount, category, date, note, payment method, and optional recurrence
- **Filtering** — Filter by date range, category, type, and search
- **Budgets** — Monthly category limits with progress bars and 80%/100% alerts
- **Dashboard** — Income, expenses, net savings, savings rate, pie & bar charts
- **Learn hub** — Searchable finance guides plus emergency fund and compound interest calculators
- **Dark mode by default** — Light mode available in Settings
- **Sample data** — Preloaded on first launch so the UI feels populated immediately

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Lucide Icons
- Recharts
- IndexedDB / LocalStorage

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command       | Description              |
|---------------|--------------------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build       |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint             |

## Privacy

Tally never sends your financial data to a server. Clearing browser site data will remove your local ledger. Use Settings to reload demo data or wipe everything.
