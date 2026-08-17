# PulseScreener — Real-Time Stock Screener

A production-style Next.js 14 + React 18 + TypeScript stock screener built for the internship brief. It demonstrates a 5,000-stock mock universe, virtualized data grid, advanced filtering, financial charting, Zustand state, TanStack Query, and a standalone WebSocket simulator.

## Stack
- Next.js 14 App Router / React 18 / strict TypeScript
- Zustand for client + real-time state
- TanStack Query for server state
- TanStack Table + TanStack Virtual for the stock grid
- TradingView Lightweight Charts for candlesticks
- Node `ws` server for simulated live prices
- Vitest for indicator/filter tests

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000. `npm run dev` starts both Next.js and the WebSocket simulator.

## Architecture
- `app/` — App Router pages and API routes
- `components/` — UI, filters, virtualized table, chart
- `hooks/` — stock data and WebSocket lifecycle
- `lib/` — mock data, indicators, filter engine
- `stores/` — Zustand store
- `server/` — WebSocket simulation layer
- `tests/` — unit/performance-oriented tests

## Performance notes
The assignment target is filter response <200 ms for 5,000 records, sort <150 ms, >55 FPS scrolling, <150 MB memory, WebSocket receipt-to-render <50 ms, LCP <2.5 s, TTI <3.5 s and CLS <0.1. These are targets to measure on the evaluator's machine; do not claim them as guaranteed results without running the benchmarks.

### Benchmark commands
```bash
npm test
npm run typecheck
npm run build
```
Use Chrome DevTools Performance/Memory and Lighthouse to record the final values in your submission report.

## Internship brief alignment
The supplied brief calls for compound component/custom hook architecture, 5,000+ row virtualization, five indicators, WebSocket reconnection/backoff, Zustand state, an advanced filter pipeline, tests and documented benchmarks. The implementation provides the core working path; extend the filter catalog and add dedicated error boundaries, Suspense/code splitting, API preset endpoints, E2E tests and a formal benchmark report before presenting it as fully production complete.
