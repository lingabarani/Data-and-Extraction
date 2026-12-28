# DataExtraction Enterprise Frontend — Implementation Plan (Revision 3)

**Date:** 2026-12-28  
**Scope:** `frontend/` only. All other directories read-only.  
**Authority:** 48 PNG references inspected. Backend routes source-code-discovered. Zero runtime-verified.

---

## 1. Verified Baseline (Evidence-First)

### TypeScript
Both portals: `tsc --noEmit` → **0 errors**. TypeScript passing does not imply working auth, API connectivity, or production readiness.

### ESLint  
Both portals: **0 errors, 0 warnings** (previous 8 warnings were resolved in prior passes).

### What is complete and functional (RETAIN)
| Asset | Evidence |
|---|---|
| Cookie-based auth (`use-auth.ts`) | Calls `/auth/me` on mount, no localStorage trust, logout POSTs to backend then redirects to `/login` |
| Login page C18 | `customer_portal/src/app/login/page.tsx` exists, matches spec layout |
| Dashboard layout auth guards | Both `(dashboard)/layout.tsx` check auth; admin additionally checks `user.is_admin` |
| Design tokens | Both `globals.css`: `--primary: 177.8 87.3% 26.7%` (#087F78 teal), `--sidebar-background: 207.3 54.5% 17.5%` (#132F44 deep ocean) |
| Config module | `shared_ui/src/lib/config.ts` — static env reads, 13 feature flags, dev/prod validation |
| Logger | `shared_ui/src/lib/logger.ts` — PII masking (3-level deep, WeakSet circular ref protection), ring buffer, dev console |
| New shared UI | `error-state.tsx`, `loading-skeleton.tsx`, `preview-data-banner.tsx`, `status-pill.tsx` |
| `formatters.ts` | `normalizePercentScore` returns `null` (no fabricated fallback); `formatPercentScore` renders "—" |
| Route error boundaries | `(dashboard)/error.tsx` exists in both portals |
| Route loading skeletons | 12 `loading.tsx` files created across both portals |
| `is_admin` in backend contract | `auth_router.py` lines 67, 117, 198, 240, 267 — present in JWT and all three auth endpoints |
| CSRF middleware | `backend/app/middleware/csrf.py` — blocks `sec-fetch-site: cross-site`, allows only configured origins |

---

## 2. All Identified Issues (Evidence-Based, No Speculation)

### CRITICAL — Build-breaking or security

| ID | File:Line | Issue | Evidence |
|---|---|---|---|
| **CR-01** | All `loading.tsx` (12 files) + both `(dashboard)/error.tsx` | Import path `@/../../packages/shared_ui/src/components/ui/loading-skeleton` bypasses tsconfig aliases. Correct alias: `@/components/ui/loading-skeleton` or `@/lib/logger`. May fail in strict module resolvers or when alias roots change. | Task I — all 14 affected files confirmed |
| **CR-02** | `customer_portal/src/app/(dashboard)/prospecting/page.tsx` | Entire C03/C04/C05/C06/C07 Discover experience is `redirect("/chat")` — 5 of 18 customer screens completely missing | Task 12 / Task 5 |
| **CR-03** | `customer_portal/src/app/(dashboard)/analytics/page.tsx` | Redirects to `/chat` — C01-adjacent analytics screen missing | Task 5 |

### HIGH — Missing screens and fabricated data

| ID | File:Line | Issue | Evidence |
|---|---|---|---|
| **H-01** | `companies/page.tsx:20` | Hardcoded "213,129 Certified Organizations" in subtitle — fabricated operational metric | Task 8 |
| **H-02** | Customer portal sidebar | C10–C17 routes not linked (lists, saved-searches, personas, monitored-searches, enrichment, settings, discover) — users cannot navigate to them | Task 10 |
| **H-03** | Admin portal — 24 routes missing | A01 (operations-dashboard), A03–A15, A17–A29 route directories don't exist as page files | Task F / Task 3 |
| **H-04** | Customer portal — 8 new routes missing | `discover`, `lists`, `saved-searches`, `personas`, `monitored-searches`, `enrichment`, `settings`, `person/[id]` | Task G / Task 5 |
| **H-05** | `shared_ui/src/components/ui/` | `data-table.tsx`, `filter-accordion.tsx`, `filter-combobox.tsx` not created yet — C02–C07 filter catalog and admin explorer tables unimplementable | Task 7 |

### MEDIUM — Error handling and observability

| ID | File:Line | Issue | Evidence |
|---|---|---|---|
| **M-01** | `pipeline-panel.tsx:174,246,315,355`, `governance-panel.tsx:98,111,122`, `orchestration-command-center.tsx:146,209`, `map-extraction-panel.tsx:206` | 11 `console.error`/`console.warn` calls with no user-visible feedback. Operational panels fail silently — admins see stale data with no alert. | Task 9 |
| **M-02** | `companies-list.tsx:89` | `catch {}` bare with no binding — cannot log or display actual error cause | Task B |
| **M-03** | `conversational-workspace.tsx:287` | `catch (err: any)` — bypasses TypeScript narrowing; `err.message` access unsafe on arbitrary thrown values | Task B |
| **M-04** | `discovery/OrgDetail.tsx:10` | `show(value: any)` renders nested objects as raw key/value pairs — PII fields (emails) displayed unobfuscated | Task E |
| **M-05** | `admin_portal/src/hooks/use-telemetry-cache.ts` | Module-level singleton cache `GLOBAL_TELEMETRY_CACHE` — persists across sign-outs; different auth session gets previous user's telemetry until page reload | Task A |
| **M-06** | Both `loading.tsx` files using `Skeleton` from wrong path | `import { Skeleton } from "@/../../packages/shared_ui/src/components/ui/skeleton"` — same non-canonical path as CR-01 | Task I |

### LOW — Maintainability and polish

| ID | File:Line | Issue | Evidence |
|---|---|---|---|
| **L-01** | Customer portal sidebar | Nav groups don't match spec: "Intelligence", "Companies", "Contacts", "Discovery", "AI Agent", "Exports" — should be "OVERVIEW", "INTELLIGENCE", "JOBS", "WORKSPACE" | Task 10 |
| **L-02** | Admin portal sidebar | Only 3 groups (Operations/Pipeline/Administration) with 7 items — spec requires 6 groups with 30 items | Task 10 |
| **L-03** | `customer_portal/src/hooks/` and `admin_portal/src/hooks/` | `use-telemetry-cache.ts` duplicated in both portals — should live in `shared_ui` (admin version is a singleton, different from customer version) | Task A |
| **L-04** | `api.ts` | `API_URL` and `config.apiBaseUrl` computed independently from same env var — potential divergence in test/mock environments | Task C |
| **L-05** | `logger.ts` | `fromError()` drops `error.message` entirely — no diagnostic detail logged even when sanitized | Task D |
| **L-06** | `discovery/SearchResults.tsx` | `useEffect` with `Promise.resolve().then()` wrapper around synchronous state reset — unnecessarily complex | Task E |
| **L-07** | `prospecting/page.tsx` | Redirect to `/chat` conflicts with spec C03/C04 route — this route should be the Discover workspace | Task 12 |
| **L-08** | `features/` directories | Neither portal has `src/features/` co-location structure — all code flat in `src/components/` | Task 3 |
| **L-09** | `preview-data-banner.tsx` | Only 4 variants; spec requires 12 (all 12 info banners from the PNGs) | Task 7 |

---

## 3. What Remains to Be Built

### Customer Portal Gap (C01–C18)

| Screen | Route | Status | Build approach |
|---|---|---|---|
| C01 Overview | `/dashboard` | PARTIAL — renders but needs: search activity chart, recent activity feed, recent searches table | Extend existing `DashboardOverview` |
| C02 People search | `/discover?mode=people` | MISSING — `/prospecting` redirects to `/chat` | Build new `/discover` route + 3-panel workspace |
| C03 Company search | `/discover?mode=companies` | MISSING | Same route, different mode state |
| C04 AI search | `/discover?mode=ai` | MISSING | Same route, AI panel active |
| C05 People filters | `/discover?mode=people&filters=open` | MISSING | State variation of C02 |
| C06 Company workforce filters | `/discover?mode=companies&filters=open` | MISSING | State variation of C03 |
| C07 Tech/job filters | `/discover?mode=companies&filters=tech` | MISSING | State variation of C03 |
| C08 Company profile | `/company/[id]` | PARTIAL — route exists; missing Evidence/History tabs and Data freshness sidebar | Extend existing |
| C09 Person profile | `/person/[id]` | MISSING — route does not exist | Create new route + profile component |
| C10 Lists | `/lists` | MISSING | Create + BLOCKED_API preview |
| C11 List detail | `/lists/[id]` | MISSING | Create + BLOCKED_API preview |
| C12 Saved searches | `/saved-searches` | MISSING | Create + BLOCKED_API preview |
| C13 Personas | `/personas` | MISSING | Create + BLOCKED_API preview |
| C14 Monitored searches | `/monitored-searches` | MISSING | Create + BLOCKED_API preview |
| C15 Enrichment jobs | `/enrichment` | MISSING | Create — `enrichment_router.py` available |
| C16 Exports | `/export` | PARTIAL — exists; missing export summary sidebar layout from PNG | Refactor existing `export-manager.tsx` |
| C17 Workspace settings | `/settings` | MISSING | Create — partial backend contract |
| C18 Login | `/login` | COMPLETE | No work needed |

### Admin Portal Gap (A01–A30)

Present: `/orchestration`, `/pipeline`, `/duplicates`, `/map-extraction`, `/autonomy`, `/settings`, `/settings/ai-keys` (7 routes).  
**Missing: 23 routes** — see Section 2 H-03.

---

## 4. Implementation Plan — Ordered Increments

Each increment is bounded, independently verifiable, and does not break existing functionality.

---

### Increment 0 — Fix all broken import paths (CR-01, M-06)

**What:** Replace `@/../../packages/shared_ui/src/...` with the canonical tsconfig aliases (`@/components/ui/...` and `@/lib/...`) in all 14 affected files.

**Files to change:**
- `customer_portal/src/app/(dashboard)/error.tsx`
- `admin_portal/src/app/(dashboard)/error.tsx`
- All 12 `loading.tsx` files in both portals

**Canonical import mapping:**
```typescript
// WRONG (current)
import { ErrorStatePage } from "@/../../packages/shared_ui/src/components/ui/error-state"
import { logger } from "@/../../packages/shared_ui/src/lib/logger"
import { KpiRowSkeleton } from "@/../../packages/shared_ui/src/components/ui/loading-skeleton"
import { Skeleton } from "@/../../packages/shared_ui/src/components/ui/skeleton"

// CORRECT (use tsconfig aliases)
import { ErrorStatePage } from "@/components/ui/error-state"
import { logger } from "@/lib/logger"
import { KpiRowSkeleton } from "@/components/ui/loading-skeleton"
import { Skeleton } from "@/components/ui/skeleton"
```

**Verification:** `tsc --noEmit` still 0 errors on both portals. No runtime behavior change.

---

### Increment 1 — Fix fabricated data, silent errors, and polish (H-01, M-01–M-04)

**1a. Remove hardcoded company count (H-01)**
- `companies/page.tsx:20` — replace "213,129 Certified Organizations…" with API-driven count from `useLeads` hook, or if unavailable, an empty state ("Companies in your workspace").

**1b. Admin panel silent catches → logger + visible error (M-01)**  
For each `console.warn`/`console.error` in admin components (`pipeline-panel.tsx`, `governance-panel.tsx`, `orchestration-command-center.tsx`, `map-extraction-panel.tsx`):
```typescript
// BEFORE
console.warn("Governance stats fetch note:", err)

// AFTER
logger.warn("Governance stats fetch failed", logger.fromError(err))
// AND: set an error state variable that renders <ErrorStateSection />
// so the operator sees an inline retry option instead of stale data
```

**1c. Fix bare catch in companies-list.tsx (M-02)**
```typescript
// BEFORE
} catch {
  toast.error("Export failed. Please check connection.")
}

// AFTER
} catch (err: unknown) {
  logger.error("Companies export failed", logger.fromError(err))
  toast.error(err instanceof Error ? err.message : "Export failed. Please check connection.")
}
```

**1d. Fix `catch (err: any)` in conversational-workspace.tsx (M-03)**
```typescript
// BEFORE
} catch (err: any) {
  toast.error(err.message || "Failed to complete chat query")

// AFTER
} catch (err: unknown) {
  const msg = err instanceof Error ? err.message : "Failed to complete chat query"
  logger.error("Chat query failed", logger.fromError(err))
  toast.error(msg)
}
```

**1e. Fix OrgDetail PII exposure (M-04)**
- Replace `show(value: any)` with a typed renderer that only displays whitelisted fields. Email fields rendered via a masked component (show first 3 chars + ***).

**Verification:** TypeScript 0 errors. ESLint 0 errors. No `console.warn`/`console.error` in admin component files except `error.tsx` boundaries.

---

### Increment 2 — Shared UI missing primitives (H-05)

Build the three missing primitives needed for C02–C07 and admin explorers:

**2a. `shared_ui/src/components/ui/data-table.tsx`**
- TanStack Table wrapper (already in `package.json` as `@tanstack/react-table` if installed, or use shadcn's DataTable pattern with the existing `table.tsx`-less Table primitive)
- Props: `columns`, `data`, `total`, `page`, `pageSize`, `onPageChange`, `onSort`, `loading`, `empty`
- Server-side pagination wired to URL params via `use-search-params-state.ts`
- Row selection with checkbox column, bulk actions bar (slides in when rows > 0 selected)
- Column visibility toggle (Columns ▼ button matching PNGs)
- Sort indicators (▲/▼ per column header)
- Loading state: renders `<TableSkeleton />` from `loading-skeleton.tsx`
- Empty state: renders `<EmptyState />` from `error-state.tsx`
- Pagination footer: "Showing X–Y of Z" using real `total` from API (never `len(results)`)

**2b. `shared_ui/src/lib/filter-types.ts`**
- `FilterInput` discriminated union: `text | multi-select | range | date-range | boolean | identifier | include-exclude`
- `FilterDefinition` interface: `{ id, label, group, input, apiParam, availability, permissionRequired? }`
- `FilterAvailability`: `'live' | 'preview' | 'blocked_api' | 'blocked_policy'`

**2c. `shared_ui/src/lib/people-filters.ts`** — full catalog from C02/C05 PNGs
Groups (all 13 from the PNG): Quick access, Exclusions & lists, Contact availability, Job title & experience (Current job title, Seniority, Current position tenure), Location (Country, State/region), Profile (Languages, Skills), Company information, Company location, Size & financials, Workforce, Technologies, Job postings, Data quality & freshness

**2d. `shared_ui/src/lib/company-filters.ts`** — full catalog from C03/C06/C07 PNGs
Groups (all 13 from PNGs): Quick access, Company information (Industry, Company type), Industry & taxonomy, Location, Size & financials (Company size, Revenue/year, Size growth 6m), Workforce headcount (Engineering, Sales), Workforce growth, Technologies (Company technologies, Recently detected, Technology anniversary), Job postings (Open position title, Job posting date), Contact availability, Business status, Exclusions & lists, Data quality & freshness

**2e. `shared_ui/src/components/ui/filter-accordion.tsx`**
- Renders a `FilterDefinition[]` group as a collapsible accordion section
- Each section: label + active count badge when filters applied
- Expand/collapse state persisted to URL or localStorage
- Each filter type renders the appropriate input (combobox, slider, date range, checkbox, etc.)
- "Reset" button per section clears that group only
- Matches the PNG: white panel, section labels in grey caps, `▼` toggle

**2f. `shared_ui/src/components/ui/filter-combobox.tsx`**
- Searchable multi-select built on Command + Popover (which are available via shadcn)
- Props: `options`, `selected`, `onSelect`, `placeholder`, `searchPlaceholder`, `maxVisible`
- Selected items shown as dismissible chips in the trigger button
- Matches "Find a filter…" search box in C02–C07 filter panels

**2g. `shared_ui/src/hooks/use-filter-state.ts`**
- Bidirectional URL sync for filter state using `useSearchParams` + `useRouter`
- Serialises arrays as comma-separated values
- Returns `{ filters, setFilter, clearFilter, clearAll, activeCount }`

**Verification:** TypeScript 0 errors. No runtime behavior changed on existing routes.

---

### Increment 3 — Complete navigation sidebars (L-01, L-02, H-02)

Update both portal sidebars to match the PNG spec exactly.

**3a. Customer portal sidebar** — replace current 6-group structure with spec 4-group:
```
OVERVIEW
  ○ Overview      /dashboard

INTELLIGENCE
  ○ Discover      /discover     ← NEW (C02-C07 unified)
  ○ Lists         /lists        ← NEW (C10)
  ○ Saved searches /saved-searches ← NEW (C12)
  ○ Personas      /personas     ← NEW (C13)
  ○ Monitored searches /monitored-searches ← NEW (C14)

JOBS
  ○ Enrichment    /enrichment   ← NEW (C15)
  ○ Exports       /export       ← EXISTING

WORKSPACE
  ○ Workspace settings /settings ← NEW (C17)
```
Remove: Companies, US & MX Vault, Decision-Makers, Live Discovery, DE Chatbot, AI Assistant from top-level (they remain accessible via `/discover` mode toggle, `/leads`, `/people`).

**3b. Admin portal sidebar** — add all 30 nav items in 6 groups matching A01–A30 PNG:
```
OPERATIONS
  ○ Operations dashboard  /               ← A01 (make / the ops dashboard)
  ○ Pipeline control      /pipeline       ← A02 existing
  ○ Temporal workflows    /workflows      ← A16 NEW
  ○ Concurrent batches    /batches        ← A17 NEW
  ○ Worker pools          /workers        ← A18 NEW
  ○ DLQ & recovery        /dlq            ← A19 NEW

DATA INGESTION
  ○ Source management     /sources        ← A03 NEW
  ○ Collection management /collections    ← A04 NEW
  ○ Raw evidence explorer /evidence       ← A05 NEW
  ○ Website intelligence  /website-intel  ← A08 NEW

DATA STEWARDSHIP
  ○ Company explorer      /company-explorer ← A06 NEW
  ○ People explorer       /people-explorer  ← A07 NEW
  ○ Taxonomy management   /taxonomy         ← A09 NEW
  ○ Entity resolution     /entity-resolution ← A10 NEW
  ○ Contact intelligence  /contact-intel    ← A11 NEW
  ○ Quality & quarantine  /quality          ← A12 NEW
  ○ Master data           /master-data      ← A13 NEW
  ○ Freshness             /freshness        ← A14 NEW

SERVING & INTEGRATIONS
  ○ Search projection     /search-projection ← A15 NEW
  ○ AI model management   /ai-models         ← A20 NEW
  ○ AWS integration       /aws               ← A23 NEW
  ○ Usage management      /usage             ← A25 NEW

INFRASTRUCTURE
  ○ Database monitoring   /db-monitoring ← A21 NEW
  ○ Infrastructure        /infra         ← A22 NEW

GOVERNANCE
  ○ Users & tenants       /users         ← A24 NEW
  ○ Security management   /security      ← A26 NEW
  ○ Compliance & governance /compliance  ← A27 NEW
  ○ Audit logs            /audit-logs    ← A28 NEW
  ○ Reports               /reports       ← A29 NEW
  ○ System settings       /settings      ← A30 existing
```

**Verification:** Every nav item is clickable. Missing routes render a `ComingSoon` stub page (not a 404). TypeScript 0 errors.

---

### Increment 4 — Build Customer Portal Discover workspace (C02–C07)

The largest customer portal task. Single `/discover` route, state-driven for all 6 screens.

**Route:** `customer_portal/src/app/(dashboard)/discover/page.tsx`  
**Remove:** `prospecting/page.tsx` redirect (H-07 / L-07)

**Architecture (from PNGs C02–C07):**
```
/discover
  ├── URL params: mode=people|companies|ai, filters=open|closed
  ├── Three panels (flex row, full viewport height):
  │   ├── AI search sidebar (220px): conversation history, proposed criteria, chat input
  │   ├── Filter panel (220px): People/Companies tab toggle + accordion filter groups
  │   └── Results workspace (flex-1): tabs + table + pagination + bulk actions
  └── Detail drawer (Sheet, 420px, right edge): opens on row click
```

**Components to build:**
- `src/features/discover/discover-workspace.tsx` — root orchestrator, manages mode/filter/results state
- `src/features/discover/ai-search-panel.tsx` — AI conversation sidebar (from C02/C04 PNGs)
- `src/features/discover/filter-panel.tsx` — People/Companies tabs + `<FilterAccordion catalog={...} />`
- `src/features/discover/results-workspace.tsx` — tabs (People/Companies/Saved searches), search bar, Columns/Sort controls, filter chips, table, pagination
- `src/features/discover/people-results-table.tsx` — columns: Person, Current role, Company, Location, Email status (masked ●●●●@example), Contact. Uses `<DataTable />`
- `src/features/discover/company-results-table.tsx` — columns: Company (name + domain), Industry, Location, Employees, Status, Completeness. Uses `<DataTable />`
- `src/features/discover/detail-drawer.tsx` — `<Sheet>` with tabs: Overview / Evidence / History / Contacts (for companies) or Overview / Evidence / History / Company (for people). RIGHT sidebar: Data freshness (companies) or Contact intelligence (people, masked)

**State management (URL-synced):**
- `mode` → `?mode=people|companies`
- `filters` → serialized filter values in URL params via `use-filter-state.ts`
- `page`, `limit` → `?page=1&limit=25`
- `sort` → `?sort=field&dir=asc|desc`

**Preview banners (required from PNG spec):**
- `<PreviewDataBanner variant="default" />` below every results table (not removable until RUNTIME_VERIFIED)

**API wiring:**
- People: `GET /api/leads?table=people&...filter params...` (SOURCE_CODE_DISCOVERED)
- Companies: `GET /api/leads&...` or `GET /api/search/organizations&...` (SOURCE_CODE_DISCOVERED)
- AI search: `POST /api/v1/discovery/search` → SSE stream (SOURCE_CODE_DISCOVERED)
- Autocomplete: `GET /api/search/autocomplete?q=...` (SOURCE_CODE_DISCOVERED)
- Save search: BLOCKED_API → button disabled with tooltip "Save search not yet available"
- Export: `GET /api/export/...` (SOURCE_CODE_DISCOVERED)
- Add to list: BLOCKED_API → button disabled

**Verification:** `/discover` renders 3-panel layout. People and Companies tabs load data. Filter accordion renders all 13 filter groups per mode. URL reflects filter state. Preview banner visible. `tsc --noEmit` 0 errors.

---

### Increment 5 — Build remaining Customer Portal routes (C08–C17)

**5a. C08 Company profile — extend `/company/[id]`**
Add missing tabs (Evidence, History) and the right-side Data freshness panel from PNG.
Evidence tab: table with Observation ID, Source, Canonical ref, Collected at, Version, State. Uses `<StatusPill />`.
History tab: timeline of changes.
Data freshness sidebar: Last updated, Coverage%, Verification, Next review, Website evidence badge, Public directory badge, Contact coverage badge. Recent changes timeline.

**5b. C09 Person profile — create `/person/[id]`**
Two-panel layout matching PNG C09:
- Left main: Overview tab (Current title, Seniority, Department, Location, Current company, Person ID, Tenure, Last verified) + Professional history table (Role, Company, Period, Source status)
- Right sidebar: Contact intelligence (Business email masked, Phone Unknown/Unavailable, Contact eligibility Masked, Email last verified Fresh) + Recent changes timeline + "Request enrichment" button

**5c. C10 Lists — create `/lists`**
Matches PNG exactly:
- Three pinned recent list cards (entity type badge, count, description, "Open list →" button)
- "All lists" table: List/Entity/Records/Owner/Updated/Visibility (Workspace/Private badges)
- "Filter: Entity type ▼ / Owner ▼ / Sort ▼" controls
- "+ New list" button → creates modal (name, entity type, description)
- API: BLOCKED_API — renders with `<PreviewDataBanner variant="default" />`

**5d. C11 List detail — create `/lists/[id]`**
Matches PNG C11:
- 4 KPI cards: Records, Eligible contacts, With websites, Reviewed today
- "Company records" section with Industry/Location/Freshness inline filter chips
- Full `<DataTable />` with Status/Completeness columns
- "Remove selected" + "Export selected" actions
- API: BLOCKED_API preview

**5e. C12 Saved searches — create `/saved-searches`**
Matches PNG C12:
- "+ Save current search" button
- "Search library" table: Name/criteria, Entity, Criteria count, Results, Last executed, Run button
- Info banner: "Saved filters are versioned; unsupported fields require review when reopening a search."
- API: BLOCKED_API preview

**5f. C13 Personas — create `/personas`**
Matches PNG C13:
- 3-up persona cards with filter chips + number badge + "Apply persona" / "Edit" buttons
- "Persona configuration" form panel: Persona name, Entity type, Seniority, Department, Company industry, Country
- "Save persona" / "Cancel" buttons
- Info banner: "Personas apply filters; they do not invent contact matches."
- API: BLOCKED_API preview

**5g. C14 Monitored searches — create `/monitored-searches`**
Matches PNG C14:
- 4 KPI cards: Configured monitors, New matches, Changed records, Next scheduled run
- Monitor configs table: Monitor/Entity, Frequency, Last run, New matches, Next run, Status (Active/Paused/Unavailable)
- "+ Set up monitor" button (disabled — BLOCKED_API)
- Info banner: "Scheduling is conditional on an approved backend monitor contract."
- API: BLOCKED_API preview

**5h. C15 Enrichment jobs — create `/enrichment`**
Matches PNG C15:
- 4 KPI cards: Jobs running, Completed jobs, Fields updated, Needs attention
- "+ New enrichment" button
- Enrichment requests table: Job ID/scope, Requested fields, inline progress bar %, Created, State (Running/Completed/Partial/Failed), View/Review action
- Info banner: "Requests are limited by source rights and authorized data eligibility."
- API: SOURCE_CODE_DISCOVERED — `GET /api/enrichment/email/jobs`, `POST /api/enrichment/email/jobs`

**5i. C16 Export — refactor `/export`**
Matches PNG C16 — 2-panel layout:
Left: New export form (Export scope select → list from `/api/lists`, File format select, Column set select, Eligibility select, info banner, "Request export" button)
Right: Export summary sidebar (Selected records, Eligible rows, Restricted fields: Excluded, Format, Link expiry, Workspace, Download availability: Pending, Audit event: Required)
Below: Export history table with EXP-IDs, Format, Rows, Requested, Status (Ready/Preparing/Expired/Failed), Download link

**5j. C17 Workspace settings — create `/settings`**
Matches PNG C17 — 2-panel:
Left: Profile & preferences (Display name, Email, Language, Time zone, Table density — editable)
Right: Workspace & permissions (Workspace, Role, Tenant, Session — read-only; People search/Export/Admin portal/Data enrichment capability badges)
Below: Notification preferences (Job completion, Monitored search changes, Product updates — On/Off toggles)

**Verification per screen:** Route renders. Data loads or preview fixture shows. Preview banner present on BLOCKED_API screens. `tsc --noEmit` 0 errors throughout.

---

### Increment 6 — Build Admin Portal new routes (A01–A30)

Each admin module follows a standard scaffold pattern. Max 300 lines per component; use feature directories.

**Standard scaffold:**
```
admin_portal/src/app/(dashboard)/{slug}/
  page.tsx          — server component, metadata, Suspense, error boundary
  loading.tsx       — module skeleton (use KpiRowSkeleton + TableSkeleton)
  error.tsx         — route error boundary

admin_portal/src/features/{module}/
  {module}-workspace.tsx  — main component (< 300 lines)
  hooks/use-{module}.ts   — typed API hook
  api-adapters.ts         — typed fetch calls for this module
  types.ts               — module-specific interfaces
```

**A01 — Operations dashboard (make `/` the ops dashboard)**
Matches PNG A01:
- 4 KPI cards: Raw observations 2.48M, Published companies 842.6K, Active workflows 38, Queue backlog 12,420 — all from API, never hardcoded
- Ingestion & publication throughput line chart (Recharts — already installed in customer portal, needs adding to admin)
- Runtime health sidebar: Temporal / PostgreSQL / MinIO / Ollama / SearXNG — `<StatusPill />` per service
- Active pipeline 7-stage strip: each stage shows record count + status badge + progress bar
- Stage names MUST come from verified backend stage registry, not hardcoded labels
- Fictional data banner: "All metrics on this mockup are fictional and must be replaced with timestamped production telemetry."
- API: `GET /api/orchestration/status`, `GET /api/stats/workspace`

**A02 — Pipeline control (`/pipeline`) — extend existing**
Matches PNG A02:
- Keep existing `PipelinePanel` as base; add:
  - 7-stage header strip (record counts + Running/Queued/Waiting/Published status badges)
  - Run overview card: Selected run ID, scope, start time, orchestration mode, processed/waiting counts, progress bar
  - Current dependencies sidebar: 3 dependency rows with status pills
  - Scoped pipeline runs table: Run ID, Stage view, Scope, Records, Progress bar, Status
- Banner: "Stage names and dependencies must be bound to verified backend stage IDs, not assumed by this design."

**A03–A05 — Source management, Collection, Raw evidence (BLOCKED_API)**
Build matching PNG exactly with preview fixtures:
- A03: Source registry table (Connector/Type/Geography/Data rights/Rate limit/Last sync/State: Enabled/Restricted/Disabled). Banner: "Credentials are masked. Source activation requires a permitted collection scope and policy approval."
- A04: Collection configuration form + Run preview sidebar. Banner: "Preview only. The backend must validate source rights, scope, quotas and duplicates."
- A05: Observations table + right-side JSON preview with redacted fields. Banner: "Evidence access is policy-controlled. Do not expose raw credentials or direct database queries."

**A06–A07 — Company/People explorer (SOURCE_CODE_DISCOVERED)**
Admin-side explorer with operational filters panel + Operational criteria form + tabbed Canonical records/Source claims/Publication history:
- Filter panel: same catalog as C03 (companies) / C02 (people)
- Operational criteria: Source dropdown, Publication state, Confidence%, Verification/freshness
- Filter chips above results
- Published badge on every result row
- Uses `GET /api/leads?table=master_organizations` / `GET /api/leads?table=people`

**A08–A30 — Remaining modules**
Each built to match the corresponding PNG exactly. Key specifics:
- **A08 Website intelligence**: Crawl volume chart + Extraction coverage 5-bar sidebar + crawl runs table
- **A09 Taxonomy**: Industry hierarchy tree (collapsible) + selected node sidebar + country mapping table (BLOCKED_API)
- **A10 Entity resolution**: Candidate comparison 2-column panel + Match features sidebar with 4 progress bars + cluster review table (BLOCKED_API)
- **A11 Contact intelligence**: Verification distribution bar chart + Verification policies sidebar + verification records table (masked emails)
- **A12 Quality & quarantine**: Failure categories bar chart + Quality gates sidebar + Quarantine queue table (Quarantined/Review/Blocked/Retry eligible states)
- **A13 Master data**: Canonical record header + Publication lineage sidebar + Field-level claims table with [masked] restricted fields (BLOCKED_API)
- **A14 Freshness**: Throughput chart + Age of evidence bar chart + Refresh queue table (BLOCKED_API)
- **A15 Search projection**: Projection lag chart + Projection consistency sidebar + Projection jobs table
- **A16 Temporal workflows**: Workflow execution history table. Banner: "Workflow history is accessed through approved backend summaries, not direct public Temporal access."
- **A17 Concurrent batches**: CSS-grid Gantt timeline (batch rows × hourly time axis, overlapping bars) + Batch handoff states + Execution legend (Observed/Blocked/Unknown)
- **A18 Worker pools**: Queue backlog chart + Pool utilization sidebar (5 progress bars) + Worker inventory table (Healthy/Late states)
- **A19 DLQ & recovery**: Failure category bar chart + Replay review sidebar + DLQ table. Banner: "Replay creates an auditable backend job. Duplicate submissions must be prevented."
- **A20 AI model management**: Inference latency chart + Model deployment status sidebar + capabilities table
- **A21 Database monitoring**: TPS chart + Storage & capacity sidebar + Database service instances table
- **A22 Infrastructure**: Compute utilization chart + Host resources sidebar + Runtime service inventory table
- **A23 AWS integration**: Transfer volume chart + Hybrid boundary health sidebar + Transfer receipts table (BLOCKED_API)
- **A24 Users & tenants**: Member directory table (Member/Workspace/Role/Access scope/Last active/Status). Banner: "Role changes and invitations require server-side authorization, tenant validation and an audit event."
- **A25 Usage management**: Usage trend chart + Workspace quotas sidebar + Usage breakdown table
- **A26 Security management**: Authentication controls panel + Security events sidebar + Access policy registry table
- **A27 Compliance & governance**: Governance controls panel + Upcoming reviews sidebar + Policy registry table
- **A28 Audit logs**: Audit event history table (Time/Actor/Action/Resource/Correlation ID/Decision/Outcome). Banner: "Audit payloads must be redacted. Exports are restricted to authorized event metadata."
- **A29 Reports**: Data quality trend chart + Published coverage bar chart + Report catalog table (BLOCKED_API)
- **A30 System settings**: Environment settings form + Feature capability status sidebar (Conditional/Unavailable) + Versioned config table. Banner: "Configuration changes are applied by authorized service owners. Secrets are never displayed."

---

### Increment 7 — Telemetry singleton cache fix and logger improvements (M-05, L-05)

**7a. Fix admin telemetry singleton (M-05)**
The admin `use-telemetry-cache.ts` uses a module-level `GLOBAL_TELEMETRY_CACHE` that persists across sign-outs. Fix: on `dataextraction:auth-cleared` event, reset the cache. This matches the existing pattern in `api.ts` which fires this event on 401 or logout.

**7b. Improve logger error message capture (L-05)**
`fromError()` currently drops `error.message`. Update to include the sanitised message:
```typescript
fromError: (err: unknown): LogContext => {
  if (err instanceof Error) {
    return {
      name: err.name,
      message: maskPii(err.message),  // sanitised, not raw
    };
  }
  return { raw: maskPii(String(err)) };
}
```

**7c. Consolidate duplicate telemetry hooks (L-03)**
Both portals have identical `use-telemetry-cache.ts`. Move the shared interface types and polling logic to `shared_ui/src/lib/use-telemetry-cache.ts`. Portal-specific hooks become thin wrappers with their own cache strategy (singleton for admin, instance for customer).

---

### Increment 8 — API configuration consolidation (L-04)

`api.ts` currently calls `resolveApiBaseUrl()` independently AND imports `config.apiBaseUrl`. They compute from the same env var but are separate constants.

Fix: in `api.ts`, read `config.apiBaseUrl` directly instead of calling `resolveApiBaseUrl()` again:
```typescript
// BEFORE (api.ts line 9-ish)
export const API_URL = resolveApiBaseUrl()

// AFTER
import { config } from "./config"
export const API_URL = config.apiBaseUrl  // single source of truth
```
Remove the re-exported `resolveApiBaseUrl` from `config.ts` if it was only used by `api.ts`.

**Verification:** No behavioral change. TypeScript 0 errors. Test: mock `NEXT_PUBLIC_API_URL` and verify `API_URL === config.apiBaseUrl` in both portals.

---

### Increment 9 — CSRF documentation and SSE auth verification

**9a. Document CSRF posture correctly**
The existing `csrf.py` middleware:
- Blocks `sec-fetch-site: cross-site` for requests carrying `dex_session` cookie
- Relies on `SameSite=lax` as a first layer
This is a standard double-submit / origin check approach. Document this clearly in `frontend/ARCHITECTURE.md`:
```markdown
## CSRF Protection

Backend middleware (`csrf.py`) enforces origin checking for all state-changing
requests that carry the `dex_session` cookie. The frontend must:
1. Never send credentials to cross-origin URLs (enforced by `authenticatedUrl()`)
2. Never relax `credentials: "include"` to non-same-origin requests
3. For SSE subscriptions, use `withCredentials: true` via `EventSource`

There is no CSRF token in the frontend because the backend uses the
sec-fetch-site origin-check approach. SameSite=lax is defense-in-depth.
```

**9b. SSE authentication verification**
Current `api.ts` `subscribeToStream` already uses `new EventSource(url, { withCredentials: true })`. Document that SSE auth is cookie-based, requires same-origin, and no `?token=` query parameter is used.

---

### Increment 10 — Design preview badge and preview controls

**10a. "DESIGN PREVIEW" badge**
Every screen in the PNG shows an amber "DESIGN PREVIEW" badge in the header. The `config.showDesignPreviewBadge` flag is `true` in dev/staging, `false` in production. Add it to both portal `Header` components:
```tsx
{config.showDesignPreviewBadge && (
  <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-700">
    Design Preview
  </span>
)}
```

**10b. Unsupported action buttons**
Login page C18 has "Forgot password?" and "Continue with organization SSO" buttons with no handlers. Mark them visibly unavailable until contracts exist:
```tsx
{/* SSO button */}
<button
  type="button"
  disabled
  title="Organization SSO is not yet configured"
  className="... opacity-50 cursor-not-allowed"
>
  Continue with organization SSO
</button>
```

---

### Increment 11 — Production build and final qualification

**11a. Add recharts to admin portal**
Admin portal `package.json` does not include `recharts`. Charts are needed for A01 (throughput), A08 (crawl volume), A17 (Gantt needs CSS grid not recharts), A18 (queue backlog), A19 (failure categories), A20 (inference latency), A21 (TPS), A22 (compute utilization), A25 (usage trend), A29 (data quality trend). Add `recharts` as a dependency matching the customer portal version.

**11b. Production builds**
Both portals: `next build` must pass with 0 errors.

**11c. Accessibility pass**
- All icon-only buttons have `aria-label`
- Tables have correct `role="table"`, `scope` on `<th>`, `aria-sort` on sortable columns
- Status pills use `role="status"` and `aria-label`
- Preview banners use `role="note"` or `role="alert"`
- Filter accordions are keyboard-navigable (Tab/Enter/Space)
- Modal/Sheet dialogs trap focus and restore on close (Radix handles this — verify no custom overrides)
- Color is never the only status indicator (StatusPill includes text)
- `prefers-reduced-motion` respected for Framer Motion animations

**11d. Visual comparison**
Screenshot each implemented route and compare against the corresponding PNG. Document discrepancies. No screen is marked PRODUCTION_READY based on a successful build.

---

## 5. API Capability Matrix (Complete — All 48 Screens)

| Screen | Status | Endpoint | Notes |
|---|---|---|---|
| C01 | SOURCE_CODE_DISCOVERED | `GET /api/stats/workspace` | Search activity chart endpoint missing |
| C02–C07 | SOURCE_CODE_DISCOVERED | `GET /api/leads`, `GET /api/search/organizations` | Full filter param mapping TBD |
| C08 | SOURCE_CODE_DISCOVERED | `GET /api/leads/{id}`, `GET /api/places/{id}` | Evidence/History tabs BLOCKED_API |
| C09 | SOURCE_CODE_DISCOVERED | `GET /api/leads/{id}` | Contact reveal `POST /api/leads/{id}/reveal` BLOCKED_API |
| C10 | BLOCKED_API | — | `GET/POST /api/lists` |
| C11 | BLOCKED_API | — | `GET /api/lists/{id}/members` |
| C12 | BLOCKED_API | — | `GET/POST /api/saved-searches` |
| C13 | BLOCKED_API | — | `GET/POST /api/personas` |
| C14 | BLOCKED_API | — | `GET/POST /api/monitored-searches` |
| C15 | SOURCE_CODE_DISCOVERED | `GET/POST /api/enrichment/email/jobs` | — |
| C16 | SOURCE_CODE_DISCOVERED | `GET /api/export/*` | — |
| C17 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/stats` | `PATCH /api/workspace` Pydantic body gap |
| C18 | SOURCE_CODE_DISCOVERED | `POST /auth/login`, `GET /auth/me` | SSO BLOCKED_API |
| A01 | SOURCE_CODE_DISCOVERED | `GET /api/orchestration/status`, `GET /api/stats/workspace` | Runtime health objects missing |
| A02 | SOURCE_CODE_DISCOVERED | `GET /api/orchestration/status`, SSE stream | Run dependency data TBD |
| A03 | BLOCKED_API | — | `GET /api/admin/sources` |
| A04 | BLOCKED_API | — | `POST /api/admin/collections/validate-scope` |
| A05 | BLOCKED_API | — | `GET /api/admin/evidence` |
| A06 | SOURCE_CODE_DISCOVERED | `GET /api/leads?table=master_organizations` | Operational filter params TBD |
| A07 | SOURCE_CODE_DISCOVERED | `GET /api/leads?table=people` | Same |
| A08 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/orchestration/telemetry` | Website crawl stats endpoint missing |
| A09 | BLOCKED_API | — | `GET /api/admin/taxonomy/nodes` |
| A10 | BLOCKED_API | — | `GET /api/admin/entity-resolution/stats` |
| A11 | SOURCE_CODE_DISCOVERED | `GET /api/enrichment/email/results` | — |
| A12 | SOURCE_CODE_DISCOVERED | `GET /api/governance/stats` | — |
| A13 | BLOCKED_API | — | `GET /api/admin/master/records/{id}` |
| A14 | BLOCKED_API | — | `GET /api/admin/freshness/stats` |
| A15 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/orchestration/status` | Projection stats TBD |
| A16 | SOURCE_CODE_DISCOVERED | `GET /api/orchestration/telemetry` | — |
| A17 | SOURCE_CODE_DISCOVERED | `GET /api/orchestration/telemetry` | Timeline timestamps TBD |
| A18 | SOURCE_CODE_DISCOVERED | `GET /api/orchestration/telemetry` | — |
| A19 | SOURCE_CODE_DISCOVERED | `GET/POST /api/dlq`, `POST /api/dlq/replay` | — |
| A20 | SOURCE_CODE_DISCOVERED | `GET /api/ai/providers/status` | — |
| A21 | SOURCE_CODE_DISCOVERED | `GET /api/stats/db` | DB instance list TBD |
| A22 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/orchestration/temporal-health` | Host/service inventory TBD |
| A23 | BLOCKED_API | — | `GET /api/admin/aws/status` |
| A24 | SOURCE_CODE_DISCOVERED (partial) | `GET /auth/me` | Full user CRUD BLOCKED_API |
| A25 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/stats/workspace` | Per-workspace quotas TBD |
| A26 | SOURCE_CODE_DISCOVERED (partial) | `secrets_router.py` | Security events/policies TBD |
| A27 | SOURCE_CODE_DISCOVERED | `GET /api/compliance/status` | — |
| A28 | SOURCE_CODE_DISCOVERED | `GET /api/compliance/audit-logs` | — |
| A29 | BLOCKED_API | — | `GET /api/admin/reports` |
| A30 | SOURCE_CODE_DISCOVERED (partial) | `GET /api/stats/workspace` | Config versions TBD |

**Totals: 29 SOURCE_CODE_DISCOVERED · 19 BLOCKED_API · 0 RUNTIME_VERIFIED**

---

## 6. Completion Classification

| Dimension | Status |
|---|---|
| TypeScript | VERIFIED PASSING (0 errors, both portals) |
| ESLint | VERIFIED PASSING (0 errors, both portals) |
| Import paths | PARTIAL — 14 files use non-canonical paths (CR-01, to fix Increment 0) |
| Auth flow | IMPLEMENTED (login/logout/guard/is_admin check) — BROWSER-UNVERIFIED |
| Design tokens | IMPLEMENTED (#087F78, #132F44 in both globals.css) |
| Fabricated data | PARTIAL — normalizePercentScore fixed; 1 hardcoded count remains (H-01) |
| Error handling | PARTIAL — route boundaries added; 11 console.* in admin panels remain (M-01) |
| Logging | IMPLEMENTED (logger.ts) — message field dropped from fromError (L-05) |
| Configuration | IMPLEMENTED (config.ts) — dual URL resolution gap remains (L-04) |
| Customer portal C01–C18 | C18 complete; C01/C08/C15/C16 partial; 13 screens missing |
| Admin portal A01–A30 | A02/A06 partial; 23 screens missing |
| Filter catalog (C02–C07) | Missing — data-table, filter-accordion, filter-combobox not built yet |
| Navigation sidebars | PARTIAL — existing routes linked; 30+ new routes not in nav yet |
| Preview banners | PARTIAL — component built; not placed on BLOCKED_API screens yet |
| Production builds | NOT VERIFIED |
| Browser auth tests | NOT VERIFIED |
| RUNTIME_VERIFIED screens | 0 |
| Production readiness | NOT READY |

---

## 7. Execution Sequence

```
Increment 0  → Fix 14 broken import paths (1 hour)
Increment 1  → Fix fabricated data + silent catches (2 hours)
Increment 2  → Build 3 missing shared primitives (1 day)
Increment 3  → Update both navigation sidebars (3 hours)
Increment 4  → Build /discover workspace C02-C07 (2 days)
Increment 5  → Build C08-C17 remaining customer routes (2 days)
Increment 6  → Build A01-A30 admin routes (4 days)
Increment 7  → Telemetry singleton + logger fixes (2 hours)
Increment 8  → API config consolidation (1 hour)
Increment 9  → CSRF docs + SSE verification (1 hour)
Increment 10 → Design preview badge + unsupported action controls (1 hour)
Increment 11 → Recharts in admin + production builds + accessibility + visual comparison (1 day)
```

**Total estimated remaining work: ~11 days of focused frontend development.**


---

## Revision 4 — Post-fix delivery status (2026-12-28)

Rev 3 was audited against the working tree. Several Rev 3 items were already resolved (non-canonical loading imports, the 213,129 hardcoded count, and the three shared primitives), while Rev 3's verification table was stale because it predated the customer ESLint failures. This section records the post-fix state.

### Verified gates

| Check | Result |
|---|---|
| `tsc --noEmit` | 0 errors, both portals |
| `eslint src` | 0 errors / 0 warnings, both portals |
| `next build` | Passes both portals |
| Admin routes | 36 (including `/settings/ai-keys`) |
| Customer routes | 26 |
| Dead navigation links | 0 customer, 0 admin |
| Module-level telemetry cache | Removed; state is per session/component instance |
| Hardcoded operational metrics | Removed from chat and export labels (remaining `$1M-$10M` values are legitimate revenue filter ranges) |

### Fixes applied

- `conversational-workspace.tsx`: removed render-time `Date.now()` ID generation, replaced mutable stream accumulators with a ref, added request cancellation/unmount abort, replaced remaining `console.*` with the structured logger, and removed fabricated 305K/63K copy.
- `use-leads.ts`: mount fetches use effect events with documented, scoped disables for the legitimate fetch-on-mount pattern; request IDs still guard stale responses.
- `contextual-chat-drawer.tsx`: drawer reset moved to an effect event; effect depends only on `isOpen`.
- Admin MCP/source registry panels: mount fetches use effect events with scoped disables.
- `admin_portal/src/hooks/use-telemetry-cache.ts`: removed the module-level `GLOBAL_TELEMETRY_CACHE` that could leak one workspace's telemetry into another; rewrote as per-session SWR state with logging on refresh failure.
- `export-manager.tsx` and `chat/page.tsx`: removed hardcoded record counts.
- Added shared `ModuleStatusPage` and `BlockedAction` primitives.
- Added 27 admin module routes (`/sources` through `/reports`) and customer `/discover`, `/person/[id]`, `/enrichment`, `/lists`, `/lists/[id]`, `/saved-searches`, `/personas`, `/monitored-searches`, `/settings`.
- New module pages are honest unavailable/contract states: they list the required endpoint, permission, and integration notes, and render no fabricated records. They are not dashboards and must not be presented as live data.

### Remaining gaps (explicit)

1. The 27 admin and 5 customer status pages still require live workspace implementation once backend contracts are runtime-verified.
2. No API call has been runtime-verified; the capability matrix remains `SOURCE_CODE_DISCOVERED`/`BLOCKED_API` only.
3. Component/unit/Playwright suites, visual comparison against all 48 references, and WCAG 2.2 AA audit are not yet complete.
4. Rev 3's "11 days" estimate is superseded by the remaining-work estimate in its own Increment 11 and the gaps above.


---

## Revision 5 — Phase 1 completion (2026-12-28)

### Shared test gate

`npm test` in `frontend/packages/shared_ui` now runs the full suite explicitly:

```
node --test tests/api.test.mjs tests/api-same-origin.test.mjs \
  tests/config-logger.test.mjs tests/formatters.test.mjs
```

Result: **8/8 pass, 0 fail**.

Before Phase 1: **2 pass / 6 fail** — five `ERR_MODULE_NOT_FOUND` failures for `src/lib/config` imported extensionlessly by `api.ts`, and one logger-shape assertion failure.

### Changes

- `packages/shared_ui/src/lib/api.ts`: import `./config.ts` so Node ESM and Next bundlers both resolve the module.
- `packages/shared_ui/package.json`: added `"type": "module"` and an explicit `test` script; the directory-form `node --test tests/` is unreliable in this Node version, so the script lists test files.
- `packages/shared_ui/tests/api-same-origin.test.mjs`: new isolated process/file for the same-origin fallback, preventing config-module cache poisoning from tests that set `NEXT_PUBLIC_API_URL`.
- `packages/shared_ui/src/lib/logger.ts`: `fromError` now returns a stable `{ name }` only (`Error` name, `Error` for strings, `UnknownError` otherwise). Message text is intentionally omitted from structured error context because it is not a guaranteed-safe PII transport; callers pass their own log message when needed.
- `packages/shared_ui/tests/config-logger.test.mjs`: added assertions for string and non-Error throws.

### Verification

| Check | Result |
|---|---|
| `npm test` (shared) | 8/8 pass |
| `node --test tests/*.mjs` | 8/8 pass |
| Customer `tsc --noEmit` | 0 errors |
| Admin `tsc --noEmit` | 0 errors |
| Customer `eslint src` | 0 errors / 0 warnings |
| Admin `eslint src` | 0 errors / 0 warnings |
| Customer `next build` | PASS |
| Admin `next build` | PASS |

### Design decisions

- **Logger shape:** `{ name }` only. This is the conservative safe shape; diagnostic messages belong in the explicit log message or a separately sanitized field, never implicitly in `fromError`.
- **Test isolation:** same-origin behavior depends on `config` being evaluated with no `NEXT_PUBLIC_API_URL`; it now lives in its own test file/process.
- **No fallback/mock:** the fix changes module resolution only; it does not add a fake API, demo login, or production fallback.

### Still blocked

- Backend API is not running on `18000`, and compose requires missing secrets (`POSTGRES_PASSWORD`, `REDIS_PASSWORD`, `SEARXNG_SECRET`). No runtime-verified screen or browser journey can be certified until it is healthy.
- 27 admin and 7 customer routes remain explicit blocked/contract states, not completed features.
- Phase 3/4 (real browser journeys, contract tests, a11y, release qualification) remains pending backend readiness and test-tooling setup.

**Classification:** `FRONTEND_UI_PARTIAL` · `FRONTEND_CONTRACT_READY_WITH_BLOCKERS` · not `INTEGRATED_AND_VERIFIED`.
