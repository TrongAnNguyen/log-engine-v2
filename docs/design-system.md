# LogEngine - Modern Minimalist

## Product Overview

**The Pitch:** LogEngine is a zero-config, ultra-fast logging solution designed specifically for Next.js applications. It instantly ingests, parses, and streams your server and client logs in a noise-free, highly structured interface.

**For:** Next.js developers and full-stack engineers who need immediate visibility into their app's health without wrangling complex query languages.

**Device:** desktop

**Design Direction:** A hyper-refined, minimalist workspace. Monochromatic palette, razor-thin borders, subtle glows, and monospace dominance for data to create a low-cognitive-load environment.

**Inspired by:** Vercel, Linear, Resend.

---

## Screens

- **Login:** Minimalist authentication gateway
- **Global Dashboard:** Grid of active projects and high-level health metrics
- **Live Stream:** Real-time, auto-scrolling terminal of incoming logs
- **Log Explorer:** Deep-dive search interface with JSON payload inspector
- **Project Settings:** API key generation and environment configuration

---

## Key Flows

**Investigating an Error:** Quickly isolating a production issue.

1. User is on **Global Dashboard** -> sees red pulse on "E-commerce Production" card
2. User clicks **Card** -> routes to **Live Stream** with `level:error` filter auto-applied
3. User clicks **Log Row** -> expands inline JSONB payload revealing the exact stack trace

---

<details>
<summary>Design System</summary>

## Color Palette

- **Primary:** `#EDEDED` - Buttons, high-contrast text, active icons
- **Background:** `#0A0A0A` - Main application canvas
- **Surface:** `#121212` - Cards, dropdowns, command palette
- **Text:** `#A1A1AA` - Standard body text, table headers
- **Muted:** `#27272A` - Borders, dividers, inactive states
- **Accent Error:** `#F87171` - Error text, critical badges
- **Accent Info:** `#60A5FA` - Info tags, focus rings
- **Accent Success:** `#4ADE80` - Success indicators, healthy pulses

## Typography

Using Geist and Geist Mono to achieve that ultra-modern, developer-focused aesthetic.

- **Headings:** `Geist`, 500, 20px (H1), 16px (H2)
- **Body:** `Geist`, 400, 14px
- **Code/Logs:** `Geist Mono`, 400, 13px
- **Small text:** `Geist`, 400, 12px
- **Buttons:** `Geist`, 500, 13px

**Style notes:** Extremely sharp corners (`border-radius: 6px` maximum). Shadows are almost imperceptible, replaced by subtle 1px inner borders (`box-shadow: inset 0 0 0 1px #27272A`). Interactive elements feature a very faint radial gradient on hover.

## Design Tokens

```css
:root {
  --color-primary: #ededed;
  --color-background: #0a0a0a;
  --color-surface: #121212;
  --color-text: #a1a1aa;
  --color-border: #27272a;
  --color-error: #f87171;
  --font-sans: "Geist", sans-serif;
  --font-mono: "Geist Mono", monospace;
  --radius-sm: 4px;
  --radius-md: 6px;
  --spacing-base: 8px;
}
```

</details>

---

<details>
<summary>Screen Specifications</summary>

### Login

**Purpose:** Secure entry point into the platform.

**Layout:** Centered single-column card on a dark canvas.

**Key Elements:**

- **Logo:** `24px` SVG, monochromatic, top-center
- **SSO Button:** Full width, `#121212` background, `#27272A` border, GitHub icon, `13px` Geist Medium
- **Email Input:** `40px` height, `#0A0A0A` background, placeholder `#52525B`
- **Submit Button:** Full width, `#EDEDED` background, `#0A0A0A` text, `13px`

**States:**

- **Loading:** Submit button text cross-fades to an `12px` spinning ring
- **Error:** Input border turns `#F87171`, sharp shake animation (`200ms`)

**Interactions:**

- **Hover Input:** Border transitions from `#27272A` to `#52525B`
- **Focus Input:** Box-shadow adds `0 0 0 1px #EDEDED`

### Global Dashboard

**Purpose:** Select projects and view account-wide status.

**Layout:** Top navigation bar (`56px`), followed by a fluid grid of project cards.

**Key Elements:**

- **Nav Bar:** Breadcrumb `LogEngine / Select Project`, User Avatar top-right `24px`
- **Search Bar:** Centered in nav, `240px` wide, `kbd` shortcut `⌘K` visible
- **Project Card:** `min-width: 320px`, `#121212` background, `6px` radius
- **Activity Sparkline:** Monochromatic line chart taking up bottom 30% of card

**States:**

- **Empty:** "No projects found" state with a dashed `#27272A` border drop-zone to create one.

**Interactions:**

- **Hover Card:** Slight lift (`translateY(-1px)`) and background shifts to `#18181B`

### Live Stream

**Purpose:** Watch logs arrive in real-time with zero latency.

**Layout:** Left sidebar for filters (`240px`), expansive right pane for logs.

**Key Elements:**

- **Top Toolbar:** Toggle "Pause Stream", Environment pill (`Production`), Search input
- **Log Row:** Full width, `32px` height, flex layout. `Geist Mono 13px`
- **Level Badge:** `min-width: 60px`. Error=`#F87171`, Info=`#60A5FA`, Warn=`#FBBF24`
- **Timestamp:** Right-aligned, `#52525B`, `HH:mm:ss.SSS` format

**States:**

- **Paused:** Top border of log container pulses `#FBBF24`
- **New Logs:** Enter from bottom with `150ms` slide-up fade

**Interactions:**

- **Click Log Row:** Expands downwards to reveal `JSONB` tree view
- **Hover JSON key:** Copies key path to clipboard

### Log Explorer

**Purpose:** Query historical logs using complex parameters.

**Layout:** Similar to Live Stream, but top toolbar is replaced by a robust multi-line query builder.

**Key Elements:**

- **Query Input:** Prominent text area, syntax highlighting for keys (`env`, `level`) and operators (`=`, `!=`)
- **Date Picker:** Minimalist dual-calendar dropdown, preset pills (`Last 15m`, `Last 24h`)
- **Histogram:** Bar chart above log list showing log volume over selected time period, bars are `#27272A`, active bar `#EDEDED`

**States:**

- **Loading:** Skeleton rows with an indeterminate linear progress bar spanning the top of the table
- **Empty:** "No logs match your query." with a "Clear Filters" button.

**Interactions:**

- **Drag Histogram:** Click and drag across bars to brush/zoom into a specific time window

### Project Settings

**Purpose:** Manage ingestion keys and team access.

**Layout:** Classic settings layout: left navigation (`200px`), right content area (`max-width: 640px`).

**Key Elements:**

- **Settings Header:** `20px` Geist 500, `margin-bottom: 32px`
- **API Key Block:** Hidden by default (dots). "Reveal" button. Copy to clipboard icon.
- **Regenerate Button:** Outline style (`border: 1px solid #F87171`), red text.
- **Usage Meter:** Thin (`4px` height) progress bar showing monthly log limit usage.

**Interactions:**

- **Click Reveal:** Requires password re-entry modal, then replaces dots with `Geist Mono` string
- **Click Copy:** Icon turns into a green checkmark (`#4ADE80`) for 2 seconds

</details>

---

<details>
<summary>Build Guide</summary>

**Stack:** NextJS + Tailwind CSS v4

**Build Order:**

1. **Live Stream:** Start here. It defines the core data display (monospace fonts, exact spacing, badges) which drives the rest of the application.
2. **Global Dashboard:** Establishes the card and grid paradigms, navigation layout.
3. **Log Explorer:** Reuses Live Stream components but introduces the query input and histogram.
4. **Project Settings:** Fleshes out forms, inputs, and standard UI patterns.
5. **Login:** Simple isolated screen to finalize the auth flow.

</details>
