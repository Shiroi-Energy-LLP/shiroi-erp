# Shiroi ERP — Full Feature Inventory + Staged Rebuild Plan

> Written 2026-11-09. Sources: `docs/modules/*.md`, `docs/CURRENT_STATUS.md`, `docs/CHANGELOG.md`, the 135 `page.tsx` routes under `apps/erp/src/app`, 4 Edge Functions, 250 migration files (~247 tables).
> Purpose: list everything the current ERP does, so we can decide what a cleaner, staged v2 keeps, drops or postpones.

---

## 0. Environment facts (as of today)

| Thing | Value | Notes |
|---|---|---|
| **Dev Supabase** | `actqtzoxjilqnldnacqz` | **Has all the data.** It is also what the live ERP actually uses. Migrations up to 223 (+224–225 sheet sync). |
| **Prod Supabase** | `kfkydkwycgijvexqiysc` (Tokyo, **paused**) | Schema stopped at about migration 012. No cutover ever ran, so it has no real business data. Any rows would be early test data from before migration 012. **Not verified from this session:** the keys only exist in Vivek's `.env.local`. |
| Live ERP | `erp.shiroienergy.com` (Vercel) | **Points at the DEV database.** "Dev" is effectively production today. |
| Keys | `PROD_SUPABASE_URL`, `PROD_SUPABASE_PUBLISHABLE_KEY`, `PROD_SUPABASE_SECRET_KEY`, `SUPABASE_ACCESS_TOKEN` | In `.env.local` (gitignored). Not in the repo or the cloud session. |

**Scale of the current system:** 11 roles · ~135 screens · ~247 tables · 4 Edge Functions · ~60 n8n workflows · 6+ inverter brand adapters · 3 external syncs (Zoho Books, Google Sheet, WhatsApp import).

---

## 1. Roles

`founder` · `hr_manager` · `sales_engineer` · `marketing_manager` · `designer` · `project_manager` · `site_supervisor` · `purchase_officer` · `finance` · `om_technician` · `customer`

Each role has its own sidebar (`apps/erp/src/lib/roles.ts`) and its own RLS policies.

---

## 2. Feature inventory by module

Columns: **Core** = needed to run the business every day. **Later** = useful but can wait. **Cut?** = rarely used, duplicated, or only for importing/cleaning old data.

### 2.1 Sales / CRM (`/sales`, `/partners`, `/referrals`, `/p/[token]`)
| Feature | Tag |
|---|---|
| Lead pipeline list with stage nav, filters, bulk actions | Core |
| Lead detail with tabs: Details, Activities, Tasks, Files, Payments, Quote | Core |
| Two paths: Quick Quote (budgetary) vs Detailed Proposal (survey + design) | Core (start with Quick Quote only) |
| Quick Quote PDF (`@react-pdf/renderer`) | Core |
| Margin-band closure rule: auto-approve / founder approval / block | Later |
| Lead won → proposal accepted → project auto-created (DB triggers) | Core |
| Duplicate-phone guard on active leads | Core |
| Channel partners/consultants, locked commission, TDS-aware payouts | Later |
| Customer proposal portal (public token link) | Later |
| Territories (`/sales/territories`), win/loss patterns (`/sales/patterns`) | Cut? |
| Legacy `/leads`, `/proposals` routes (redirect to `/sales`) | Cut |

### 2.2 Contacts (`/contacts`, `/companies`)
| Feature | Tag |
|---|---|
| Separate person and company records (HubSpot-style), many-to-many roles | Core (simplify) |
| Contacts linked to any lead/proposal/project with a role label | Core |
| Shared activity timeline (calls, notes, WhatsApp, visits, status changes) | Core |

### 2.3 Design (`/design`, `/design/[leadId]`, `/price-book`)
| Feature | Tag |
|---|---|
| Designer workspace per lead: layouts, PVsyst/PVWatts simulation, specs | Later |
| BOM built from the Price Book | Core |
| Price Book with categories, facets, settings, yearly refresh | Core |
| PVWatts API → PVLib microservice fallback | Later |
| AI narrative for proposals (Claude) | Later |

### 2.4 Projects (`/projects`, `/projects/[id]/*`)
| Feature | Tag |
|---|---|
| Project list and detail | Core |
| 13-tab workflow: Details → Survey → BOI → BOQ → Delivery → Execution → QC → Liaison → Commissioning → Free AMC → Progress → Materials → Certificates | Core, but **too many tabs**. Merge into about 6 stages. |
| BOI / BOQ with locking (`boi_locked`, `actuals_locked`) | Core |
| "Send to Purchase" handoff from BOQ | Core |
| Delivery challans | Core |
| 10 execution milestones + tasks + milestone photos | Core |
| Daily site reports with edit/correction flow (`/projects/[id]/reports`, `/daily-reports`, `/my-reports`) | Core |
| QC gates (`/qc-gates`, `/projects/[id]/qc`) | Later |
| Change orders, delays (with responsibility), milestones (in the "More" menu) | Later |
| Commissioning report → creates plant-monitoring credential + Free AMC | Core |
| Handover PDF, DC certificates, Documents tab | Later |
| Google Sheet live sync from Manivel's dashboard (`/sheet-sync`) | Cut? (temporary bridge) |
| Data review triage (`/data-review/projects`), `/data-quality` | Cut (cleanup tools) |
| Command Center + reconciliation (`/command-center`, `/reconciliation`) | Later |

### 2.5 Purchase / Procurement (`/procurement`, `/purchase`, `/vendors`, `/vendor-portal`)
| Feature | Tag |
|---|---|
| Per-project purchase queue built from BOQ lines | Core |
| RFQ to many vendors over Gmail/WhatsApp link, public vendor quote portal | Later |
| Quote comparison matrix, L1 highlight, per-item award, generate POs | Later |
| Purchase Orders with founder approval, send to vendor | Core |
| Quick PO flow (no RFQ) | Core (start here) |
| Material requisitions | Later |
| Vendor bills, bill review, PO vs bill reconciliation (`/vendor-bills`) | Later |
| Vendor master | Core |
| BOM + voucher Excel import (`/bom-review/import`) | Cut (one-time import) |
| Purchase intake, budgets (`/purchase/*`) | Duplicates `/procurement`. Merge. |

### 2.6 Finance (`/invoices`, `/payments`, `/cash`, `/vendor-payments`, `/vouchers`, `/profitability`, `/msme-compliance`)
| Feature | Tag |
|---|---|
| Customer invoices with GST split, FY-aware numbering | Core |
| Customer payment receipts (immutable), payment schedule per milestone | Core |
| Automatic payment follow-up tasks + hourly escalation (pg_cron) | Later |
| Payment tracker / dashboard / reconciliation | Later |
| Vendor payments with MSME 45-day alerts | Later |
| Project cash position (`/cash`), orphan invoices | Later |
| Project profitability | Later |
| GST e-invoice framework | Later |
| Zoho Books live API sync (pull 12 modules, push vouchers) | Later. Blocked on OAuth credentials today. |
| All money totals via SQL RPCs (no JS sums) | Core rule |

### 2.7 Expenses (`/expenses`)
| Feature | Tag |
|---|---|
| Employee expense vouchers with auto voucher number (e.g. `MAN-007`) | Core |
| Project expenses: submitted → verified → approved. General expenses: submitted → approved | Core |
| Expense categories admin | Core |

### 2.8 Liaison (`/liaison`, `/liaison/net-metering`)
| Feature | Tag |
|---|---|
| Net-metering pipeline: NMA → CEIG → TNEB application → inspection → demand note → meter → service effected | Core |
| CEIG hard-block trigger for systems ≥10 kWp; `ceig_scope` set by client | Core |

### 2.9 O&M (`/om/*`)
| Feature | Tag |
|---|---|
| AMC contracts (Free AMC auto-seeded with 3 visits), visit scheduling | Core |
| Service tickets with SLA; auto-ticket on failed IR test | Core |
| Plant monitoring credential vault (encrypted) | Later |
| Live inverter telemetry: FIMER/ABB, Sungrow, Deye live; Growatt/GoodWe/Solarman/Huawei/SMA adapters. Partitioned readings + rollups. | Later |
| O&M profitability | Later |
| Historical plants import review (`/om/import-review`) | Cut (one-time) |
| Customer outreach queue + WhatsApp drip sequences (8 n8n flows) | Later |

### 2.10 HR (`/hr/*`)
| Feature | Tag |
|---|---|
| Employee master (auth user ↔ profile ↔ employee) | Core |
| Leave requests and approvals | Core |
| Attendance | Later |
| Payroll export to Zoho, compensation with strict RLS | Later |
| Certifications, training, microlearning engine | Later |
| Salary benchmarking | Cut? |

### 2.11 Inventory (`/inventory`)
| Feature | Tag |
|---|---|
| Per-piece stock: serialised items + cut-length cable with scrap threshold | Later |
| Warranty / RFQ / work-order / LOI tables (schema only, no UI) | Cut |

### 2.12 Cross-cutting
| Feature | Tag |
|---|---|
| Role dashboards (`/dashboard`) | Core (one simple dashboard per role) |
| Tasks (`/tasks`, `/my-tasks`), activities (`/activities`) | Core |
| AI "Ask" over ERP data (RAG, `/ask`, `/admin/rag-debug`) | Later |
| WhatsApp group-chat import (`/whatsapp-import`) | Cut (one-time) |
| Supabase Storage for files (~16 GB, ~20k objects) | Core |
| n8n automation (digests, reminders, syncs) | Later |
| Sentry monitoring, bug-report button | Core |
| Solar Gold design system (`packages/ui`) | Core (reuse) |

---

## 3. Why it feels cumbersome / has bad data (summary)

- **Too much at once.** 135 screens and 11 roles were built in about 7 months, before the team was using the basics every day.
- **Data came from many imports:** HubSpot, Zoho Books `.xls`, WhatsApp chats, Google Drive folders, BOM sheets, historical plants, and Manivel's Google Sheet. Each one created duplicates, uncertain system sizes and invalid financials. That is why `/data-review`, `/data-quality`, `/om/import-review`, `/sheet-sync` and `/bom-review/import` exist.
- **Two sources of truth.** Manivel's Google Sheet overwrites ERP projects every 10 minutes, so the ERP is not the master.
- **Duplicated surfaces:** `/purchase` vs `/procurement`, `/leads`+`/proposals` vs `/sales`, three payment dashboards, two reconciliation pages.
- **Dev is production.** The live app runs on a DB named "dev", on Micro compute that froze on 2026-09-26.

---

## 4. Staged rebuild plan (v2)

Principle: **each stage goes live and is used by the team for 2–4 weeks before the next one starts.** Only clean, verified data moves into v2.

| Stage | Scope | Who uses it | Data brought over |
|---|---|---|---|
| **0. Foundation** (1 wk) | New Supabase project (Mumbai `ap-south-1`), new Next.js app in the monorepo (`apps/erp-v2`) reusing `packages/ui`, `packages/supabase`, auth, roles (start with 5: founder, sales, PM, purchase, finance), Sentry | Vivek | Employees and logins only |
| **1. Customers + Sales** | Contacts/companies, leads pipeline, activities, tasks, Quick Quote + PDF, won → project | Sales, founder | Cleaned contacts and **open** leads only (dedupe by phone) |
| **2. Projects (simple)** | Project list/detail with about 6 stages: Survey → BOM/BOQ → Procurement → Installation (milestones + daily reports + photos) → Liaison/Net-metering → Handover | PM, site supervisor | Active projects, checked by Manivel. **Stop the Google Sheet sync**: v2 becomes the master. |
| **3. Purchase** | Price book, vendors, Quick PO with founder approval, delivery challans | Purchase officer | Price book 26-27, active vendors |
| **4. Money** | Invoices (GST), customer receipts, milestone payment schedule, expense vouchers | Finance, all staff (expenses) | Open receivables only. Zoho Books stays the accounting master. |
| **5. O&M** | AMC contracts, visits, service tickets | O&M technician | Commissioned plants + AMC contracts |
| **6+. Add-ons, one at a time** | RFQ + comparison, Zoho sync, inverter telemetry, HR leave/payroll, inventory, liaison automation, customer portal, AI, WhatsApp drips | as needed | — |

**Rules carried over from v1 (they work):** the 25 NEVER-DO rules in `CLAUDE.md`, `ActionResult<T>`, money in `NUMERIC(14,2)` + SQL RPCs, numbered migrations, all four CI gates.

**Rules to add for v2:**
1. A stage gets no new feature until the team has used it daily for 2 weeks.
2. No bulk import without a dedupe + review step. Old data is migrated by script per stage and checked by the module owner.
3. One source of truth per entity. No two-way spreadsheet sync.
4. Keep v1 read-only on the current DB as the archive/reference until v2 covers its stage.

---

## 5. Decisions needed from Vivek

1. Use the existing paused prod project (Tokyo, `kfkydkwycgijvexqiysc`), or create a **new project in Mumbai** (recommended: lower latency from Chennai, and a clean slate)?
2. New app in the same monorepo (`apps/erp-v2`, recommended: reuses UI/types/CI), or a new repository?
3. Who signs off on clean data for each stage (Sales: ?, Projects: Manivel, Purchase: ?, Finance: ?).
4. Compute size for the new DB (Small or above. Micro froze on dev).
