# LogEngine Phase 1: SaaS Foundation & Project Management Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish the multi-tenant SaaS foundation, including user authentication (Better Auth), account-level tiers, and the ability for users to manage personal projects.

**Architecture:** Extend the existing Prisma schema to support multi-tenancy. Use tRPC for project management operations. Implement a protected `/dashboard` layout using Next.js App Router and Better Auth middleware.

**Tech Stack:** Next.js (App Router), Prisma, Better Auth, tRPC, Tailwind CSS v4, Geist Sans/Mono.

---

### Task 1: Prisma Schema Expansion

**Files:**
- Modify: `prisma/schema.prisma`

- [ ] **Step 1: Update Prisma models**
  Add `UserTier` enum, `Project`, `ApiKey`, and `Log` models. Relate `Project` to `User` and `ApiKey`/`Log` to `Project`.

```prisma
enum UserTier {
  FREE
  PRO
}

model User {
  // ... existing fields
  tier          UserTier  @default(FREE)
  projects      Project[]
  // ... existing relations
}

model Project {
  id        String   @id @default(cuid())
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  userId    String
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  apiKeys   ApiKey[]
  logs      Log[]

  @@index([userId])
}

model ApiKey {
  id        String   @id @default(cuid())
  key       String   @unique
  createdAt DateTime @default(now())

  projectId String
  project   Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
}

model Log {
  id        String   @id @default(cuid())
  level     String   // info, warn, error
  env       String   // production, local
  message   String
  payload   Json     // JSONB
  createdAt DateTime @default(now())

  projectId String
  project   Project  @relation(fields: [projectId], references: [id], onDelete: Cascade)

  @@index([projectId])
  @@index([createdAt])
}
```

- [ ] **Step 2: Generate Prisma Client**
  Run: `pnpm prisma generate`
  Expected: Success.

- [ ] **Step 3: Run Migration**
  Run: `pnpm prisma migrate dev --name add_project_models`
  Expected: Success.

- [ ] **Step 4: Commit**
  ```bash
  git add prisma/schema.prisma
  git commit -m "db: add project, apikey, and log models with multi-tenancy"
  ```

---

### Task 2: Design System Integration (Tokens & Global CSS)

**Files:**
- Modify: `src/styles/globals.css`

- [ ] **Step 1: Add design tokens to CSS**
  Implement the Modern Minimalist tokens from `docs/design-system.md`.

```css
@import "tailwindcss";

@theme {
  --font-sans: "Geist", sans-serif;
  --font-mono: "Geist Mono", monospace;

  --color-primary: #ededed;
  --color-background: #0a0a0a;
  --color-surface: #121212;
  --color-text: #a1a1aa;
  --color-border: #27272a;
  --color-error: #f87171;
  --color-info: #60a5fa;
  --color-success: #4ade80;

  --radius-sm: 4px;
  --radius-md: 6px;
}

:root {
  --background: var(--color-background);
  --foreground: var(--color-text);
}

body {
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-sans);
}
```

- [ ] **Step 2: Commit**
  ```bash
  git add src/styles/globals.css
  git commit -m "style: apply design system tokens and global dark theme"
  ```

---

### Task 3: Better Auth UI Implementation

**Files:**
- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/signup/page.tsx`

- [ ] **Step 1: Implement Login Page**
  Create a minimalist login form following the screen specs in `docs/design-system.md`.

- [ ] **Step 2: Implement Signup Page**
  Create a matching signup form.

- [ ] **Step 3: Commit**
  ```bash
  git add src/app/\(auth\)/
  git commit -m "feat: add minimalist login and signup pages"
  ```

---

### Task 4: Dashboard Shell & Navigation

**Files:**
- Create: `src/app/(dashboard)/layout.tsx`
- Create: `src/app/(dashboard)/dashboard/page.tsx`
- Create: `src/app/_components/nav-bar.tsx`

- [ ] **Step 1: Implement Navigation Bar**
  `src/app/_components/nav-bar.tsx` should follow the screen spec: `56px` height, breadcrumb style, user avatar.

- [ ] **Step 2: Implement Dashboard Layout**
  The layout should protect all routes within `(dashboard)` using `auth.getSession()`.

- [ ] **Step 3: Commit**
  ```bash
  git add src/app/\(dashboard\)/ src/app/_components/nav-bar.tsx
  git commit -m "feat: implement protected dashboard layout and nav bar"
  ```

---

### Task 5: Project CRUD (tRPC & UI)

**Files:**
- Create: `src/server/api/routers/project.ts`
- Modify: `src/server/api/root.ts`
- Create: `src/app/(dashboard)/dashboard/_components/create-project-dialog.tsx`

- [ ] **Step 1: Create Project Router**
  Implement `create`, `list`, and `delete` procedures. Ensure `userId` is automatically bound from the session.

- [ ] **Step 2: Register Router**
  Add `projectRouter` to `src/server/api/root.ts`.

- [ ] **Step 3: Implement Project Cards Grid**
  On `/dashboard/page.tsx`, fetch projects and display them as monochromatic cards with "Project Name" and "ID".

- [ ] **Step 4: Implement Create Project Flow**
  Add a button and modal to create a new project.

- [ ] **Step 5: Commit**
  ```bash
  git add src/server/api/routers/project.ts src/app/\(dashboard\)/dashboard/
  git commit -m "feat: implement project management (CRUD) with tRPC"
  ```
