# LogEngine Phase 3: Real-time Dashboards Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the "Command Center" of LogEngine—a real-time live stream for incoming logs and a powerful search explorer for historical data.

**Architecture:** Use SSE (Server-Sent Events) or optimized polling to stream logs from Cloudflare KV to the Live Stream UI. Use a background persistence worker to move logs from KV to PostgreSQL for historical search in the Log Explorer.

**Tech Stack:** Next.js (App Router), Cloudflare KV, Prisma (JSONB/PostgreSQL), SSE, Tailwind CSS v4.

---

### Task 1: Live Stream UI (The Terminal)

**Files:**
- Create: `src/app/(dashboard)/dashboard/[projectId]/live/page.tsx`
- Create: `src/app/_components/log-row.tsx`

- [ ] **Step 1: Implement Log Row Component**
  Create a `Geist Mono` row with level badges, timestamp, and message. Must be exactly as described in `docs/design-system.md`.

- [ ] **Step 2: Implement Live Stream Page**
  Set up the layout with a fixed-height terminal area. Implement auto-scrolling logic for new logs.

- [ ] **Step 3: Commit**
  ```bash
  git add src/app/\(dashboard\)/dashboard/\[projectId\]/live/ src/app/_components/log-row.tsx
  git commit -m "ui: implement the high-fidelity live stream terminal"
  ```

---

### Task 2: Real-time Data Pipeline (KV to UI)

**Files:**
- Create: `src/app/api/v1/projects/[projectId]/stream/route.ts`

- [ ] **Step 1: Implement SSE Endpoint**
  Create a route that polls Cloudflare KV for the latest logs and streams them to the client using Server-Sent Events.

- [ ] **Step 2: Connect UI to Stream**
  In the Live Stream page, use `EventSource` to receive and display logs.

- [ ] **Step 3: Commit**
  ```bash
  git add src/app/api/v1/projects/\[projectId\]/stream/route.ts
  git commit -m "feat: implement real-time log streaming from KV to UI"
  ```

---

### Task 3: Persistence Worker (KV to PostgreSQL)

**Files:**
- Create: `src/server/workers/persistence.ts`
- Create: `src/app/api/workers/persistence/route.ts`

- [ ] **Step 1: Implement Persistence Logic**
  Create a function that fetches a batch of logs from KV, upserts them into PostgreSQL, and then deletes them from KV.

- [ ] **Step 2: Expose Worker Endpoint**
  Expose a secure route that can be triggered by a Cloudflare Cron Trigger or Vercel Cron.

- [ ] **Step 3: Commit**
  ```bash
  git add src/server/workers/ src/app/api/workers/
  git commit -m "feat: implement background persistence pipeline from KV to DB"
  ```

---

### Task 4: Log Explorer (Historical Search)

**Files:**
- Create: `src/app/(dashboard)/dashboard/[projectId]/explorer/page.tsx`
- Create: `src/server/api/routers/log.ts`

- [ ] **Step 1: Implement Log Search Router**
  Create a tRPC procedure to query the `Log` model. Use Prisma's JSONB features to filter by `payload` fields.

- [ ] **Step 2: Implement Explorer Page**
  Create the search interface with multi-line query builder and log list. Use the same `LogRow` component but without auto-scroll.

- [ ] **Step 3: Implement JSON Inspector**
  Add a modal or expanded view to inspect the full JSON payload.

- [ ] **Step 4: Commit**
  ```bash
  git add src/app/\(dashboard\)/dashboard/\[projectId\]/explorer/ src/server/api/routers/log.ts
  git commit -m "feat: implement historical log explorer with JSONB search"
  ```
