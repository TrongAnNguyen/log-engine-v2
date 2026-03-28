# LogEngine Phase 2: Ingest Engine Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the high-performance ingestion pipeline. This includes API key generation, the ingestion API endpoint, and the initial buffer storage using Cloudflare KV.

**Architecture:** API Keys are generated per-project. The ingestion endpoint is a Next.js Edge Route for low latency. It validates the key against the database (cached or direct) and writes the log payload to Cloudflare KV.

**Tech Stack:** Next.js (Edge Runtime), Cloudflare KV (or local emulator), Prisma.

---

### Task 1: API Key Generation (Server Side)

**Files:**
- Modify: `src/server/api/routers/project.ts`
- Create: `src/lib/keys.ts`

- [ ] **Step 1: Implement Key Generation Utility**
  Create a utility to generate secure, prefix-based API keys (e.g., `le_live_...`).

- [ ] **Step 2: Add `generateApiKey` Procedure**
  Add a tRPC procedure to create a new `ApiKey` for a given `projectId`.

- [ ] **Step 3: Commit**
  ```bash
  git add src/lib/keys.ts src/server/api/routers/project.ts
  git commit -m "feat: add secure API key generation logic"
  ```

---

### Task 2: Ingestion API Endpoint (Edge)

**Files:**
- Create: `src/app/api/v1/ingest/route.ts`

- [ ] **Step 1: Implement Edge Route**
  Create a POST handler using `export const runtime = 'edge'`.

- [ ] **Step 2: Validate API Key**
  The route should check the `x-api-key` header against the `ApiKey` model.

- [ ] **Step 3: Implement KV Buffering**
  Write the validated log payload to Cloudflare KV using a key format like `log:[projectId]:[timestamp]:[random]`.

- [ ] **Step 4: Commit**
  ```bash
  git add src/app/api/v1/ingest/route.ts
  git commit -m "feat: implement high-performance edge ingestion endpoint"
  ```

---

### Task 3: Ingest SDK (Basic)

**Files:**
- Create: `src/lib/sdk/index.ts`

- [ ] **Step 1: Implement Lightweight SDK**
  Create a simple class or function `log.info()`, `log.error()` that sends a POST request to our `/api/v1/ingest` endpoint.

- [ ] **Step 2: Commit**
  ```bash
  git add src/lib/sdk/
  git commit -m "feat: add initial LogEngine SDK for internal use"
  ```
