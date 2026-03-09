# Nexus — Enterprise Campaign Intelligence Dashboard

> Frontend Engineering Assessment · Production-Grade SaaS Application

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Project Structure

```
src/
├── components/
│   ├── ui/                     # Design system primitives
│   │   ├── Badge.tsx           # Status indicators with glow effects
│   │   ├── Btn.tsx             # Button with variant system
│   │   ├── Card.tsx            # Surface container
│   │   ├── Checkbox.tsx        # With indeterminate state support
│   │   ├── Input.tsx           # Controlled input with focus/error states
│   │   ├── Modal.tsx           # Backdrop + centered card
│   │   ├── ProgressBar.tsx     # Animated fill bar
│   │   ├── Select.tsx          # Styled native select
│   │   ├── Spinner.tsx         # Loading indicator
│   │   └── index.ts            # Barrel export
│   ├── charts/
│   │   ├── LineChart.tsx       # SVG area + line chart
│   │   └── BarChart.tsx        # SVG bar chart
│   ├── Notifications.tsx       # Toast notification stack
│   └── Sidebar.tsx             # Navigation + active job badge
│
├── data/
│   ├── mockCampaigns.ts        # 12 seeded campaigns
│   ├── mockJobs.ts             # 3 initial jobs
│   ├── mockPerformance.ts      # 30-day time series
│   └── serviceLayer.ts         # Delay + error simulation primitives
│
├── features/
│   ├── campaigns/
│   │   ├── components/
│   │   │   ├── CampaignTable.tsx   # Full-featured data table
│   │   │   ├── CampaignDetail.tsx  # Tab shell
│   │   │   ├── OverviewTab.tsx     # Editable form
│   │   │   ├── AssetsTab.tsx       # Drag-and-drop upload
│   │   │   ├── PerformanceTab.tsx  # Charts with all states
│   │   │   └── StatsOverview.tsx   # KPI summary cards
│   │   └── hooks/
│   │       ├── useDebounce.ts      # Generic debounce hook
│   │       └── useUnsavedWarning.ts # beforeunload guard
│   ├── jobs/
│   │   └── JobsPanel.tsx           # Job lifecycle viewer
│   ├── analytics/
│   │   └── AnalyticsView.tsx       # Aggregated charts
│   └── settings/
│       └── SettingsView.tsx
│
├── state/
│   ├── reducer.ts              # Pure reducer, all action types
│   ├── useAppStore.ts          # Hook: state + async action creators
│   └── AppContext.tsx          # Context + useApp() hook
│
├── types/
│   └── index.ts                # All TypeScript types
│
└── utils/
    └── format.ts               # Number/currency/percentage formatters
```

---

## Architecture

### State Management — `useReducer` + Context

```
useAppStore (hook)
├── state           ← useReducer(appReducer, initialState)
├── dispatch        ← raw dispatch for sync actions
├── notify()        ← creates + auto-dismisses notifications
├── updateCampaignStatus() ← optimistic update with rollback
├── updateCampaign()       ← debounced save simulation
└── createJob()            ← full job lifecycle engine
```

The `AppContext` wraps the entire tree. Components call `useApp()` to access the store. No component contains business logic — all async behavior lives in action creators.

### Optimistic UI Pattern

```
1. Snapshot originals
2. Dispatch optimistic state (status + "_optimistic" suffix)
3. await simulateDelay(900ms)
4a. success → dispatch real status + success toast
4b. failure (12% rate) → dispatch originals back + error toast
```

### Job Simulation Engine

```
createJob(name, campaignId)
  ├─ ADD_JOB { status: "pending" }
  ├─ await 1500ms   ← queue latency
  ├─ UPDATE_JOB { status: "processing", progress: 5 }
  └─ for step in [15, 28, 42, 57, 71, 84, 93, 100]:
       ├─ await 400–1000ms   ← variable poll interval
       ├─ 18% fail chance (before 84%) → status: "failed"
       └─ UPDATE_JOB { progress: step }
     └─ UPDATE_JOB { status: "completed" }
```

---

## Feature Checklist

| Feature | Implementation |
|---|---|
| Sortable table | Click column headers, toggling asc/desc |
| Multi-filter panel | Status + Channel dropdowns, combined with search |
| Debounced search | `useDebounce(280ms)` custom hook |
| Pagination | 8 rows/page, 5-page smart window |
| Bulk selection | Indeterminate checkbox, bulk status change |
| Optimistic UI | Instant update + 12% simulated rollback |
| Job lifecycle | Pending → Processing → Completed/Failed |
| Drag-and-drop upload | Drop zone + per-file progress tracking |
| Delete confirmation modal | Two-step flow via Modal component |
| Unsaved changes warning | `useUnsavedWarning` + `beforeunload` event |
| Form validation | Field-level errors, required fields |
| Loading state | Spinner component |
| Empty state | Illustrated empty message |
| Error state | Retry CTA, 15% simulated failure rate |
| Charts (line + bar) | Pure SVG, zero external dependencies |
| Toast notifications | Auto-dismiss, type-colored, stack of 5 |

---

## Tech Stack

- **React 18** + **TypeScript (strict)**
- **Vite** — dev server + build
- **Tailwind CSS** — utility classes + CSS variables for design tokens
- Zero external state/chart libraries — pure React primitives

### Production Upgrade Path

| Current | Production |
|---|---|
| `useReducer` + Context | Zustand (ergonomics, devtools) |
| Custom SVG charts | Recharts (interactivity, tooltips) |
| Inline `setTimeout` | TanStack Query (caching, polling, retries) |
| Client-side filter | Server-side API + cursor pagination |
| React Hook Form (manual) | React Hook Form + Zod schema validation |
