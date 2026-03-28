# Design Spec: LogEngine SaaS

**Date:** 2026-03-27  
**Status:** Approved  
**Topic:** LogEngine - Zero-config Logging for Next.js (including Account & Project Management)

## 1. Executive Summary
LogEngine is a "zero-config" logging solution designed for Next.js developers. It provides a lightweight SDK for explicit logging, a real-time "Live Stream" dashboard, and a deep-search "Log Explorer". It operates as a multi-tenant SaaS, allowing users to create accounts, manage personal projects, and view logs specific to those projects.

## 2. Goals & Success Criteria
- **Zero-config feel:** Minimal setup to get logs flowing.
- **Low Latency:** Logs should appear in the dashboard in <1s.
- **Powerful Search:** Support complex queries against nested JSON payloads.
- **SaaS Ready:** Secure user authentication, multi-tenancy (1 User : N Projects), and user-level tiered retention.

## 3. Architecture (Serverless Hybrid)
To balance ingestion speed with search capabilities, LogEngine uses a hybrid pipeline:

1.  **Ingestion (Edge):** Next.js SDK -> POST to Vercel/Cloudflare Edge Route -> Cloudflare KV (Put).
2.  **Live Pipeline (Polling/SSE):** Dashboard -> Next.js Route Handler -> Cloudflare KV (Get) -> SSE/Polling to UI. *Note: KV has eventual consistency, so live logs may have a 1-5s propagation delay.*
3.  **Persistence Pipeline:** Background Cron/Worker -> Fetch from Cloudflare KV -> Upsert to PostgreSQL.
4.  **Query Engine:** Dashboard -> Prisma (PostgreSQL JSONB) -> GIN Indexed Search.

## 4. Data Model (Prisma)
- **User:** `id`, `email`, `password`, `tier` (Enum: FREE, PRO). *Uses Better Auth for session management.*
- **Project:** `id`, `name`, `userId` (Relation to User).
- **ApiKey:** `key`, `projectId`.
- **Log:** `id`, `level`, `env`, `message`, `payload` (JSONB), `projectId`, `createdAt`.

## 5. Feature Breakdown

### 5.1 Authentication & App Shell
- **Auth Flow:** Standard `/login` and `/signup` using Better Auth (Email/Password).
- **Routing:** All user-facing views are nested under a protected `/dashboard` route.

### 5.2 Dashboard (Global View)
- **Projects List:** `GET /dashboard` displays all projects owned by the user. Includes a quick action to "Create New Project".
- **User Settings:** `/dashboard/settings` to view tier status and manage account details.

### 5.3 Project View (The "Command Center")
Nested under `/dashboard/[projectId]`:
- **Live Stream (`/live`):** Real-time global view of all logs for the project. Environment toggles. Powered by Cloudflare KV.
- **Log Explorer (`/explorer`):** Deep-search interface with power-user query syntax (e.g., `level:error AND payload.user.id:123`) and time-range selection.
- **Project Settings (`/settings`):** View API keys, rename project, or delete project.

### 5.4 Ingest SDK
- Minimal footprint. Explicit payload support: `log.info("msg", { meta: 'data' })`.
- Validates against `ApiKey` linked to the specific `Project`.

## 6. Infrastructure & Deployment
- **Frontend/API:** Next.js (App Router).
- **Real-time Buffer:** Cloudflare KV.
- **Database:** PostgreSQL (Neon/Supabase) with GIN indexes on `payload`.
- **Authentication:** Better Auth + API Key validation.

## 7. Retention Policy
Retention limits are determined by the **User's Tier**, applying to all their projects:
- **Free Tier:** 3 days retention.
- **Pro Tier:** 30 days retention.
- Automated cleanup via daily Prisma cron job based on the owning user's tier.