# AI accounting platform blueprint

How Puzzle (puzzle.io) works, feature by feature, and a reference architecture for building your own AI accounting product.

Written 24 November 2026 for a technical audience (engineers, architects, a technical founder).

## 1. Scope, sources and limits

**What this is based on.** Public material only, read on 24 November 2026:

- Puzzle's marketing site (about 35 product, pricing, integration and comparison pages)
- Puzzle's public help center at `help.puzzle.io` (about 95 of roughly 210 articles)
- Puzzle's public API documentation at `puzzle-api.readme.io` and its MCP page
- Press coverage, funding announcements, founder interviews and job postings

**What was not done.** Nobody signed in to the app, no app screens were seen, and no code was inspected. Screen names and button labels below come from help articles, not from looking at the product.

**How to read the claims.**

- **Stated** means a Puzzle page or article says it.
- **Inferred** means it is reasoning from the evidence and could be wrong.
- Percentages such as "85–90% auto-categorised" are Puzzle's own marketing figures, not independent measurements. Different Puzzle pages give different numbers for the same thing.
- The pages were read through a tool that summarises text, so re-check any figure on the source page before you quote it to investors or customers.

**Parts 2 to 4 describe Puzzle. Parts 5 to 10 are an original design for your product**, informed by what Puzzle's public behaviour shows is needed. They are not a description of Puzzle's internals, which are not public.

## 2. The product at a glance

| Item | What is public |
|---|---|
| What it is | Accounting software (a general ledger) for US startups and small businesses, with AI doing the first pass of bookkeeping and optional human bookkeeping services on top |
| Core idea | Connect bank, card, payroll and payment accounts once. Transactions flow in daily, are categorised automatically, and feed a ledger that shows cash-basis and accrual-basis books from the same data |
| Users | Founders ("Simple view"), accountants and bookkeepers ("Advanced view"), accounting firms managing many clients |
| Market limits | US businesses and USD only. No multi-currency, no inventory, no native multi-entity consolidation |
| Money movement | None. Puzzle does not pay bills, collect payments or run payroll. Partner tools do that; Puzzle records it |
| Automation model | AI or rules propose, a human confirms. Recurring postings on an already approved schedule post automatically |
| Pricing | Starter $30, Core $72, Complete $120, Scale $360 per month. Services from $99 per month per entity |
| Scale claimed | About 7,000 to 10,000 companies depending on the page; founded 2019, publicly launched 2023; about $50M raised |
| Tech stack (from job posts and the security page) | TypeScript, Node, React, Next.js, GraphQL and REST, Postgres, some Python, Google Cloud, Auth0, Cloudflare, Plaid and Finicity for bank connections |

One more public fact worth knowing: in September 2026 a company called Accrual was reported to be buying Puzzle's accounting-firm business. Puzzle says it continues independently for startups and small businesses. Treat firm-facing features as the least stable part of what follows.

## 3. How the system works end to end

Every feature hangs off one pipeline. A transaction moves through these stages:

1. **Connect.** The user links accounts: native connectors for a few fintechs (Mercury, Brex, Ramp, Stripe, Gusto and others) and Plaid for every other US bank.
2. **Ingest.** Transactions sync once a day overnight. Each account has an ingestion start date, and history depth depends on the bank (90 days to 24 months through Plaid).
3. **Categorise.** Each transaction gets a ledger category from a fixed precedence of rules and learned models (section 4.2).
4. **Review and confirm.** A person checks the "To confirm" queue and confirms. A confirmed transaction is locked against edits until someone unconfirms it.
5. **Post to the ledger.** The transaction becomes double-entry journal lines in both the cash-basis and accrual-basis books.
6. **Adjust for accruals.** Schedules for revenue recognition, prepaid expenses and fixed assets add monthly entries to the accrual books.
7. **Reconcile.** Each bank and card account is tied to the institution's month-end balance.
8. **Close and lock.** A checklist is completed and the period is locked.
9. **Report.** Dashboard metrics and financial statements read from the ledger, with drill-down to the underlying transactions.

Two state machines matter most:

- **Transaction:** uncategorised → categorised (appears in financials) → confirmed (locked).
- **Period:** open → locked. Anything that would land in a locked period is posted to the first unlocked period instead, and stays there.

## 4. Feature by feature

Each feature has three parts: what it does, how it behaves for the user, and what you would need to build.

### 4.1 Connections and data ingestion

**What it does.** Pulls financial activity from external systems so nobody types transactions in.

**How it behaves (stated).**

- An Integrations screen with "Add Connection". Categories: banks and cards, payroll, revenue (Stripe only), bills (Bill.com, optionally Ramp), multi-entity (Joiin), and a read-only QuickBooks Online link used for migration.
- Anything unsupported becomes a manual account kept current by CSV upload. PDF statements can be imported through the AI chat.
- Each connection shows status, linked accounts and last sync. Per-account actions: pause, archive, reset (wipe and resync, blocked while any period is locked), remove.
- An opening balance is confirmed per account at first reconciliation. Until then a placeholder entry sits against retained earnings.
- Possible duplicates (same description, amount and date) are flagged.
- Integrations are described as read-only, with one exception: Puzzle pushes its chart of accounts and vendors to Ramp.

**What you would need to build.**

- A connector framework: one interface (authorise, list accounts, fetch transactions since cursor, fetch balances) with an adapter per provider.
- A bank-data aggregator contract (Plaid or an equivalent for your market) rather than direct bank integrations.
- A raw landing table that stores every provider payload unchanged, keyed by provider ID, so ingestion is idempotent and can be replayed.
- Per-account ingestion start date, sync cursor, and health status.
- CSV and PDF statement import as the fallback path.

### 4.2 Transaction feed and categorisation

**What it does.** Turns raw bank lines into categorised accounting transactions and gives a person one queue to review.

**How it behaves (stated).**

- One feed with tabs All, To confirm and Confirmed, each with a count. Default range is the last three months. Stripe activity sits in its own section with summary and detail views.
- Categorisation sources, in priority order:
  1. **Linked-transaction rules.** Transfers between own accounts, card payments and payroll withdrawals are paired by amount, date and vendor. These always win, and linking also confirms.
  2. **Custom rules** the user wrote.
  3. **Learned rules** ("PuzzleBot") derived from that user's confirmed choices.
  4. **Rules derived from other customers'** categorisations.
  5. **Rules written by Puzzle's team.**
- A "Categorized By" column shows the source: Suggested, Linked, User, Rule or AI.
- An AI categoriser button handles rows nothing else matched. An "ask AI" lookup summarises an unknown vendor and suggests a category (one help article says this uses OpenAI).
- When context is missing, the owner is asked in the app or by email and replies in plain English; the AI maps the reply to a category.
- Custom rule conditions: description contains or equals, amount range, specific accounts. Actions: category, vendor rename, classes. Rules apply to unconfirmed transactions only, never confirm anything, and never touch a locked period.
- Clicking a row opens a side drawer: split across categories, create a rule, assign a task to a colleague, attach documents, comment.
- Bulk select, bulk categorise and bulk confirm. Saved filter views are per user.

**What you would need to build.**

- A categorisation pipeline that runs the stages in a fixed order and records which stage decided, with a confidence score.
- A rule engine with a small condition language, applied in the background with an "impacted" count.
- A transfer-matching job that pairs the two sides of one money movement.
- A vendor normaliser that maps messy bank descriptions to a clean vendor record.
- A review queue with bulk actions; this screen is where users spend most of their time.
- A feedback loop: every human correction becomes training data and a candidate rule.

### 4.3 Chart of accounts and the dual-basis general ledger

**What it does.** Holds the books. Puzzle's main differentiator is showing cash and accrual books side by side from one dataset.

**How it behaves (stated).**

- A default startup chart of accounts with five-digit numbers: 1xxxx assets, 2xxxx liabilities, 3xxxx equity, 4xxxx revenue, 5xxxx cost of revenue, 6xxxx operating expenses, 7xxxx other operating, 8xxxx non-operating, 91000–93999 uncategorised and clearing accounts.
- Parent and sub-account hierarchy. Accounts carry descriptions and keywords used by category search.
- The general ledger screen has a basis selector (cash or accrual), a period selector, filters, and drill-down to entries.
- Manual journal entries have a reporting basis of Cash, Accrual or Both, and statuses Draft, Posted and Voided. Editing a posted entry creates a reversing entry plus a new one. Auto-reverse on a chosen date is supported.
- Classifications: groups containing classes (department, location, project). One class per group per transaction.
- The public API confirms the design: the income statement endpoint takes `basis=cash|accrual` as a query parameter, and the docs describe the ledger as append-only.

**Inferred.** Cash versus accrual is a tag on journal entries chosen at report time, not two separate databases. The API's revenue source types (`transaction`, `invoice`, `schedule`, `subledger`) suggest subledgers that post summarised entries into the main ledger.

**What you would need to build.**

- An append-only double-entry ledger where every entry balances and corrections are new reversing entries.
- A `basis` field on each entry: `cash`, `accrual` or `both`. A cash report reads `cash` plus `both`; an accrual report reads `accrual` plus `both`.
- Chart-of-accounts templates per business type, with hierarchy.
- Dimension tags (classes) on journal lines.

### 4.4 Reconciliation

**What it does.** Proves the ledger matches the bank.

**How it behaves (stated).**

- A list of bank, card and investment accounts with "Reconciled through" and an automatic check of Puzzle's balance against the institution's month-end balance, showing any difference.
- Manual flow: choose account and month (months in order) → optionally upload one statement PDF for side-by-side viewing → enter the statement ending balance → tick transactions → a Difference field recalculates → Complete is enabled only at exactly zero.
- Reconciled transactions are locked to that reconciliation. Only the latest period can be reopened.
- AI flow: a "Reconcile [account]" task where an agent works through the month, explains unmatched items, and waits for confirmation.
- Stripe: a monthly reconciliation report compares the processor receivable balance with Stripe's own balance summary. Revenue, fees and refunds are posted separately per payout so the net matches the bank deposit.

**What you would need to build.**

- A reconciliation record per account and period: opening balance, statement closing balance, the set of cleared transactions, the difference, status.
- A daily balance snapshot per account from the provider, for the automatic check.
- Statement PDF parsing (this is where an LLM with document input earns its cost).
- Clearing accounts for processors and payroll so multi-step money movements tie out.

### 4.5 Month-end close and period locking

**What it does.** Gives a repeatable checklist for finishing a month and prevents later changes.

**How it behaves (stated).**

- A close checklist: reconcile → review balance-sheet categorisation → clear uncategorised items → review new fixed assets → review the statements → lock the month. Users can add custom items.
- Dashboard progress per month: one ring for share of transaction value categorised, one for share confirmed, with a list of what is still outstanding.
- A locked-period setting: choose the latest locked month and everything up to it is locked.
- "AI Close" for accountants: tasks are created automatically each month ("Reconcile [account]", "Review month-end close for accuracy"), can be added from templates, run on a schedule, and carry forward monthly.
- Marketing describes the agent workflow as: describe the task in plain language → lock it into explicit repeatable steps → review proposed entries with reasoning and sources → run a scan afterwards.

**Inferred.** There is no multi-step sign-off chain (preparer, then reviewer). Review state lives at transaction level (confirmed) and period level (locked).

**What you would need to build.**

- A checklist template with per-month instances and auto-computed completion where possible.
- A period lock enforced inside the ledger posting function, not in the UI.
- A task runner for scheduled agent tasks, each producing a proposal that waits for approval.

### 4.6 Accrual automation

Four related features, all schedule-driven.

**Revenue recognition (stated).**

- Policies define the method (over time or point in time), the calculation (daily on a 360-day year, daily actual, straight-line monthly, or manual) and the account mapping (revenue, deferred revenue, discounts, refunds).
- Stripe invoices import with their service period. Each line waits as Unconfirmed until a policy is applied and confirmed.
- On confirmation the system builds a schedule, posts a deferral on the invoice date, and posts monthly recognition entries.
- Changes go to a revenue subledger and post to the main ledger hourly, or immediately on request.
- Usage-based Stripe billing is not supported.

**Prepaid expenses (stated).** The user creates a schedule from a transaction or manually: start date, duration, and recognition type. The original expense is reclassified to a prepaid asset and released monthly. Confirmed schedules cannot be edited, only voided and recreated.

**Fixed assets (stated).** Transactions categorised to asset accounts above a threshold (typically $2,500) appear as drafts. The user sets useful life and in-service date. Depreciation is straight-line only, with a half-month convention in month one and no salvage value. Actions: pause, dispose (computes gain or loss), void.

**Accrued expenses (stated).** Done with an auto-reversing journal entry, an accrual date on a vendor transaction, or a chat prompt that finds missing recurring accruals and drafts entries.

**Note.** Marketing says prepaids are detected automatically and schedules can be edited with downstream recalculation. The help center describes them as user-started and not editable. The help center is the safer guide to actual behaviour.

**What you would need to build.**

- One generic schedule engine: a source document, a total amount, a start, an end, a method, and the two accounts to move value between. Revenue, prepaids and depreciation are the same mechanism with different accounts.
- A monthly job that posts the next entry for each active schedule to the accrual books.
- Policy records so accountants configure behaviour once.
- A subledger for high-volume sources, posting one daily summary entry with drill-down.

### 4.7 Bills and invoicing

**Bills (stated).**

- Created manually, imported by CSV, or synced from Bill.com or Ramp.
- Payment matching links a bank transaction to a bill. Partial payments, one payment across several bills from one vendor, and several payments against one bill are supported.
- Bills are voided, never deleted. An accounts payable aging report can be exported.
- 1099 support: vendors over $600 in contractor-type categories are suggested; filing happens elsewhere.

**Invoices (stated).**

- Created in the app or imported; Stripe invoices sync automatically.
- Sent by email with a PDF attached and simple branding (logo, colour, business details). Credit memos and duplication are supported.
- Payments are matched from the transaction or the invoice. Stripe-paid invoices match automatically; bank and cheque payments need manual matching.
- Accounts receivable aging in buckets: current, 1–30, 31–60, 61–90, 91+.

**What you would need to build.**

- Bill and invoice documents with line items and a status machine (draft → posted → partially paid → paid → void).
- A payment-application table linking bank transactions to documents, many-to-many.
- PDF generation and transactional email for invoices.
- Aging reports computed from open balances as of any date.

### 4.8 Payroll journals

**How it behaves (stated).** Each pay run from Gusto, Rippling, Deel or Central becomes journal entries split into wages, bonuses, employer taxes, benefits and retirement, with employee and department breakdowns where the provider supplies them. A payroll clearing account matches the bank withdrawal. Other providers are handled by manual entry or uploading a payroll report in chat.

**What you would need to build.** A payroll connector that maps provider pay-run fields to ledger accounts, plus the clearing-account pattern.

### 4.9 Dashboard and metrics

**What it shows (stated).**

- Summary metric cards for recent periods, with a Customize control to turn cards on and off. Some cards are limited to higher plans.
- A close and review section with the percentage confirmed and a list of pending work.
- In Advanced view, a financial statements section with tabs for cash activity, profit and loss, and balance sheet.
- The dashboard is empty until the first sync finishes. Revenue cards need Stripe.

**Metric definitions (stated).**

| Metric | How it is calculated |
|---|---|
| Cash (card value) | Sum of balances across connected bank and investment accounts as of today |
| Cash (card graph) | Daily balance, bank accounts only |
| Net burn | The user picks one: revenue minus operating expenses; change in bank balances; accrual operating income; or a typed-in custom figure. Window is a three-month average or last month |
| Runway | Current cash divided by the chosen burn, shown as a month count and the last month cash covers. Shows infinite when the company is generating cash |
| Spending | Money paid to outside vendors categorised as expense. Excludes payroll, transfers, card payments, debt repayments and balance-sheet items |
| MRR | Monthly Stripe subscriptions plus one twelfth of annual and one quarter of quarterly ones, at list price times quantity. Ignores discounts and metered usage |
| ARR | MRR × 12 |
| MRR movement | Beginning, new, reactivation, expansion, contraction, lost, ending; by value or customer count |
| Gross churn | Lost MRR ÷ beginning MRR |
| EBITDA | Net income plus interest, tax, depreciation and amortisation lines |

Note that "cash" has three different definitions depending on the screen (dashboard card, cash activity report, balance sheet). If you build this, pick one definition per screen and label it.

**What you would need to build.**

- A metrics service that computes each card from the ledger or from provider balances, with the formula stored as configuration so it can be explained in the UI.
- Pre-aggregated monthly balances per account and basis, so the dashboard does not scan every journal line.
- Drill-down from any number to the transactions behind it. Puzzle does this everywhere, and it is what makes the numbers trusted.

### 4.10 Reports

**Stated.**

- Cash activity (cash basis only: cash in, cash out, net burn), profit and loss, balance sheet (both bases), spending by vendor, revenue by account, customer or product, and people cost from payroll.
- No formal cash flow statement, no budgets, no scenario modelling. Forecasting is delegated to partner tools or to AI templates (13-week cash forecast, runway estimate).
- View by month, quarter or year at compact, summary or detailed level.
- Export to CSV, PDF or Excel with options for basis, period, classes and breakdowns. A downloads area holds trial balances, full ledger detail and a year-end tax package.
- "Spotlight" highlights large period-over-period changes on the cash activity report. The threshold is not documented.

### 4.11 AI features

**Stated.**

- **Chat.** Plain-English questions over the live ledger, with answers citing transactions. Accepts PDF or CSV statements, shows a parse preview (count, date range, balance check), and imports only after approval.
- **Cowork.** Agent tasks between closes: match invoices to payments, find missing receipts, flag unusual vendor activity, find subscriptions still being paid.
- **Close.** The month-end agent workflow in section 4.5.
- **Accuracy review.** Six kinds of check: vendor categorised inconsistently, a feed of items needing a human, variance analysis with user-set thresholds, close review with high, medium or low confidence tags, pre-drafted reconciliations, and ledger scans for double postings and unusual amounts.
- **Example thresholds from templates.** Variance: accounts moving more than 5% or $1,000. Anomalies: round-figure entries over $5,000, postings outside working hours, reversals within three days, first-time large vendors.
- **Metering.** AI credits shared across chat, agents and imports: 25 lifetime on the two lower plans, 100 or 300 per month on the upper two, with paid top-up packs. The cost per action is not published.
- **Control.** AI must be switched on per company. Every agent action is described as propose-then-confirm and recorded in the audit log.

**Not public.** Which models are used (beyond the single OpenAI mention), whether customer data trains models, and how the "deterministic locked steps" are implemented.

### 4.12 Users, roles, firms and audit

**Stated.**

- Roles: Owner, Full access, Partial access (works the books but cannot change company settings, users or locked periods), Limited access (view and export). Firms also get a read-only Client access role.
- Per-user and company-wide two-factor requirements. Seats limited by plan.
- A firm Admin Portal: team members assigned to client companies with a role each, client company creation from a chart-of-accounts template, and user groups.
- An audit log page exists; its contents and filters are not documented publicly.

### 4.13 API and MCP

**Stated.**

- A partner REST API at `/rest/v0`, access by request. OAuth2 authorisation-code flow, 24-hour access tokens, non-expiring refresh tokens.
- One coarse read scope and 18 granular write scopes.
- Resources: companies, accounts, transactions, journal entries, bills, invoices, vendors, customers, products, payroll, reports, metrics, documents, onboarding, and firm-level checks.
- Transactions accept a category hint or an exact chart-of-accounts key; bulk create takes up to 500 per request.
- Error codes include a "still processing, retry later" response and a "resource locked" response.
- Prefixed IDs such as `ven_…` and `cls_…`. Money is returned as decimal strings.
- No webhooks, rate limits, pagination or idempotency rules are documented.
- A hosted MCP server lets AI assistants read the books, and write only when the user opts in per connection, with confirmation on each change.

### 4.14 Packaging

| Plan | Price per month | What it adds |
|---|---|---|
| Starter | $30 | Auto-categorisation, cash and accrual books, statements, one seat |
| Core | $72 | Burn, runway and margin insights, spend and revenue tracking, variance analysis, custom chart of accounts, five seats |
| Complete | $120 | Accuracy review, AI reconciliations, classes, revenue recognition, native fintech integrations, unlimited seats |
| Scale | $360 | Subledgers, no volume limits, backup and restore |

Human services sit on top: a review tier from $99 per month per entity and full-service bookkeeping from $499, plus one-off projects (migration $149, catch-up bookkeeping, tax filing, fractional CFO).

**Inferred.** The business model is moving from pure software toward software plus a marketplace of partner bookkeepers, with Puzzle handling billing.

## 5. Reference architecture for your own platform

Everything from here on is a proposed design, not a description of Puzzle.

### 5.1 Design principles

1. **The ledger is deterministic; AI only proposes.** No model output writes to the books directly. Models produce proposals; a posting service validates and writes.
2. **Append-only.** Journal entries are never updated or deleted. Corrections are reversals.
3. **One dataset, two bases.** Tag each entry with its basis instead of maintaining two ledgers.
4. **Every number traces to its source.** Each journal line links back to the transaction, document or schedule that caused it.
5. **Idempotent ingestion.** Replaying a provider sync must never create duplicates.
6. **Multi-tenant from day one.** Every table carries a company ID, enforced at the database level.

### 5.2 Components

```mermaid
flowchart LR
  subgraph Sources
    A[Bank aggregator]
    B[Payment processor]
    C[Payroll provider]
    D[CSV / PDF upload]
  end
  A & B & C & D --> E[Connector service]
  E --> F[(Raw event store)]
  F --> G[Normaliser]
  G --> H[Categorisation pipeline]
  H --> I[Review queue]
  I --> J[Posting service]
  K[Schedule engine] --> J
  L[Bills and invoices] --> J
  J --> M[(Ledger: Postgres)]
  M --> N[Balance aggregates]
  N --> O[Reports and metrics API]
  M --> O
  P[AI services] -. proposals .-> I
  P -. reads .-> M
  O --> Q[Web app]
  I --> Q
  M --> R[(Audit log)]
```

| Component | Responsibility |
|---|---|
| Connector service | OAuth and token storage per provider, scheduled sync, cursor tracking, connection health |
| Raw event store | Unmodified provider payloads, keyed by provider and external ID, kept for replay |
| Normaliser | Converts payloads to one internal transaction shape; cleans vendor names; detects duplicates |
| Categorisation pipeline | Runs transfer linking, rules, learned model and LLM fallback in order; records source and confidence |
| Review queue | The "to confirm" work list, tasks, comments, bulk actions |
| Posting service | The only writer to the ledger. Validates that entries balance, checks period locks, assigns basis, writes entries and audit records in one database transaction |
| Schedule engine | Revenue, prepaid and depreciation schedules; posts due entries monthly |
| Bills and invoices | Document lifecycle, payment application, aging |
| Balance aggregates | Per company, account, month and basis totals, updated as entries post |
| Reports and metrics API | Statements, dashboard cards, drill-down queries, exports |
| AI services | Categorisation fallback, vendor lookup, statement parsing, chat over the ledger, close agents |
| Audit log | Who or what changed which record, when, with before and after values |

### 5.3 Suggested stack

A conservative stack that a small team can run:

| Layer | Suggestion | Why |
|---|---|---|
| Database | PostgreSQL | Transactions, constraints and row-level security suit a ledger; exact decimal types |
| Backend | TypeScript (NestJS) or Python (FastAPI) as a modular monolith | Split into services later only where load demands |
| Background work | A durable job or workflow runner (for example Temporal, or a Postgres-backed queue to start) | Syncs, schedule posting and agent runs must survive restarts and retry safely |
| Front end | React with Next.js | Data-heavy tables, drawers, drill-down |
| File storage | Object storage with per-tenant prefixes | Statements, receipts, invoice PDFs |
| Auth | A managed identity provider with MFA and organisation support | Do not build this yourself |
| Bank data | An aggregator that covers your target market | Coverage decides which market you can serve |
| AI | A hosted LLM API behind your own interface, plus a small in-house classifier | Lets you change provider and keep cheap cases off the LLM |
| Hosting | One major cloud, one region to start, infrastructure as code | Simplifies the compliance audit |

Start as a modular monolith with clear internal boundaries matching the component table. A ledger gains nothing from early microservices and loses transactional safety.

## 6. Core data model

The minimum set of tables. All carry `company_id`.

| Table | Key fields | Notes |
|---|---|---|
| `company` | name, ledger_start_date, locked_through, base_currency | `locked_through` is the period lock |
| `connection` | provider, status, credentials_ref, last_synced_at | Credentials live in a secrets store, not this table |
| `financial_account` | connection_id, type, ledger_account_id, ingestion_start_date, sync_cursor | A bank or card account |
| `raw_event` | provider, external_id, payload, received_at | Unique on provider + external_id |
| `transaction` | financial_account_id, date, amount, description, vendor_id, status, category_account_id, categorised_by, confidence, linked_transaction_id | Status: uncategorised, categorised, confirmed |
| `transaction_split` | transaction_id, amount, category_account_id, description | Each split becomes its own ledger line |
| `ledger_account` | code, name, type, parent_id, is_postable, keywords | Chart of accounts |
| `journal_entry` | date, basis, source_type, source_id, status, reverses_entry_id, memo, created_by | Basis: cash, accrual, both. Never updated after posting |
| `journal_line` | journal_entry_id, ledger_account_id, debit, credit, vendor_id, customer_id | Debits must equal credits per entry |
| `journal_line_class` | journal_line_id, class_id | Dimension tags |
| `rule` | conditions, actions, origin, enabled, applies_from | Origin: user, learned, global |
| `vendor` / `customer` | name, aliases, default_category | Aliases drive name clean-up |
| `schedule` | type, source_type, source_id, total, start, end, method, from_account, to_account, status | Type: revenue, prepaid, depreciation |
| `schedule_line` | schedule_id, period, amount, journal_entry_id | One per month; entry ID set when posted |
| `bill` / `invoice` | counterparty, lines, due_date, status, balance | Voided, never deleted |
| `payment_application` | transaction_id, document_type, document_id, amount | Many-to-many matching |
| `reconciliation` | financial_account_id, period, opening, closing, difference, status | Plus a join table of cleared transactions |
| `balance_snapshot` | financial_account_id, date, balance | From the provider, for automatic checks |
| `account_balance_monthly` | ledger_account_id, month, basis, debit_total, credit_total | Aggregate for fast reports |
| `task` | type, assignee, due, status, related_record | Checklist items, review requests, agent tasks |
| `ai_proposal` | kind, payload, reasoning, confidence, status, decided_by | Everything AI suggests, pending approval |
| `audit_event` | actor_type, actor_id, action, record, before, after, at | Actor can be a user, a rule or an agent |

**Rules to enforce in the database, not just in code.**

- Store money as integers in minor units, or exact decimals. Never floating point.
- A constraint or trigger that rejects a journal entry whose lines do not balance.
- No update or delete permission on `journal_entry` and `journal_line` for the application role.
- Row-level security on `company_id`.

## 7. Key mechanisms

### 7.1 Posting a bank transaction on both bases

A confirmed card purchase of 100 for software:

- One entry tagged `both`: debit Software expense 100, credit Card liability 100.

A customer invoice of 1,200 for a 12-month subscription, paid a week later:

- Invoice date, `accrual`: debit Accounts receivable 1,200, credit Deferred revenue 1,200.
- Each month, `accrual`: debit Deferred revenue 100, credit Revenue 100.
- Payment date, `accrual`: debit Cash 1,200, credit Accounts receivable 1,200.
- Payment date, `cash`: debit Cash 1,200, credit Revenue 1,200.

The cash report reads `cash` and `both` entries; the accrual report reads `accrual` and `both`. Cash balances agree on both bases, which is the check that the design is working.

### 7.2 Categorisation pipeline

Run in this order and stop at the first confident answer:

1. **Transfer and payment linking.** Find the opposite side of the same movement in another connected account (equal and opposite amount, dates within a few days).
2. **User rules.** Exact, explainable, highest trust.
3. **Per-company history.** Same normalised vendor was confirmed to the same category several times.
4. **Cross-company prior.** What most companies of this type assign this vendor to.
5. **LLM fallback.** Give the model the description, amount, vendor lookup result and the company's chart of accounts; ask for a category from that list only, with a confidence and a one-line reason.
6. **Ask the human.** Below a confidence threshold, leave uncategorised and notify the owner.

Store which stage decided. Auto-confirm nothing at first; later, allow auto-confirm only for stages 1 to 3 above a strict threshold, as a company setting.

### 7.3 Period lock

The posting service checks `locked_through` before writing. Decide one behaviour and keep it: either reject the write, or (as Puzzle does) post into the first open period. The second avoids blocked syncs but produces entries dated differently from their source, so show both dates.

### 7.4 Reconciliation check

For each account and month end: ledger balance for the linked account versus the provider's balance snapshot. Zero difference shows a green state. A non-zero difference opens a reconciliation task listing unmatched candidates: ledger transactions missing from the statement, statement lines missing from the ledger, and likely duplicates.

### 7.5 Metrics

Compute dashboard cards from `account_balance_monthly` and `balance_snapshot`. Keep each formula in one place, show the definition in a tooltip, and make every card clickable through to the rows that produced it.

## 8. AI design

| Use | Input | Output | Guardrail |
|---|---|---|---|
| Categorisation fallback | One transaction plus the chart of accounts | Category, confidence, reason | Category must exist in the chart; low confidence goes to a human |
| Vendor lookup | Raw description | Clean vendor name, business type | Cached per description pattern |
| Statement parsing | PDF | Rows, opening and closing balances | Reject unless opening + rows = closing |
| Chat over the books | Question | Answer with cited rows | Read-only tools; model writes queries through a safe API, never raw SQL |
| Close agents | A task template | A proposal: entries, matches or flags | Stored as `ai_proposal`; a person approves; the posting service writes |
| Anomaly checks | Ledger data | Flags | Mostly plain rules and statistics, not an LLM |

Practical points:

- Most "AI" value in bookkeeping comes from rules, history and matching. Reserve the LLM for the long tail and for documents; this keeps cost and error rates down.
- Make repeatable work deterministic: once a task works, save it as explicit steps or a query and re-run that, rather than re-prompting each month.
- Log prompt, model version, output and the human decision for every proposal. This is both your audit trail and your evaluation set.
- Get a contractual no-training guarantee from the model provider and state your data-use policy publicly. Puzzle's public pages leave this unclear, which is an opening for you.
- Meter AI usage per company from the start if you intend to charge for it.

## 9. Security, compliance and correctness

- **Tenant isolation.** Row-level security plus tests that try to read across companies.
- **Secrets.** Provider tokens in a secrets manager, encrypted, never logged.
- **Encryption.** In transit and at rest; managed keys.
- **Access.** MFA, role-based permissions matching section 4.12, short-lived sessions, no standing production access for engineers.
- **Audit.** Immutable audit events for every write, including those by rules and agents.
- **Compliance.** Customers and accounting firms will ask for a SOC 2 report or your region's equivalent. Start the controls early; the audit takes months.
- **Financial data rules.** Check what your target market requires for bank-data access, data residency and bookkeeping-record retention. These differ by country and decide which aggregator you can use.
- **Correctness tests.** Property tests that every entry balances, that cash balances agree across bases, that replaying ingestion changes nothing, and that locked periods never change.
- **Backups.** Point-in-time recovery, and a tested restore.

## 10. Build roadmap

Sizes are rough estimates for a team of three to five engineers with one accounting expert, not commitments.

| Phase | Scope | Outcome |
|---|---|---|
| 1. Ledger core (about 2–3 months) | Companies, users, chart-of-accounts templates, posting service, manual journal entries, CSV import, profit and loss and balance sheet | A correct, boring ledger |
| 2. Feeds and review (about 2–3 months) | Bank aggregator connector, raw event store, transfer linking, rules, review queue, confirm flow, dashboard with cash, burn and runway | The daily-use product; first pilot customers |
| 3. Trust (about 2 months) | Reconciliation, period lock, close checklist, audit log, roles, exports | An accountant can close a month in it |
| 4. AI layer (about 2–3 months) | LLM categorisation fallback, vendor lookup, statement parsing, chat with citations, variance flags | The "AI accounting" claim becomes real |
| 5. Accrual depth (about 3 months) | Schedule engine, revenue recognition, prepaids, fixed assets, bills, invoices, payment matching | Accrual-basis customers |
| 6. Platform (ongoing) | Payroll and processor connectors, firm portal, public API, agent tasks | Distribution through accountants and partners |

**Hire or contract a qualified accountant from phase 1.** The hard parts are accounting decisions (how each provider event maps to entries), not code.

**Where to differ from Puzzle.** Puzzle's public limits are your possible openings:

- US and USD only: other countries and multi-currency are unserved by it.
- No inventory.
- No native multi-entity consolidation.
- No budgeting or forecasting inside the product.
- No formal cash flow statement.
- Daily sync rather than real time.
- Unclear AI data-use policy.

## 11. What to learn from and what not to copy

Safe to learn from:

- General accounting practice: double entry, accrual schedules, reconciliation, period close. None of this belongs to anyone.
- Product patterns common across the industry: review queue, rules, drill-down, propose-then-approve.

Do not copy:

- Puzzle's text, screen designs, icons, chart-of-accounts wording, prompt library or brand names such as feature names.
- Anything obtained by signing in and extracting data, or by inspecting their code. Their terms prohibit automated access, scraping and reverse engineering.

Before launch, have a lawyer review your terms, your use of bank data and any comparison marketing that names competitors.

## 12. Known gaps in this analysis

- No app screens were seen, so layout details and exact dashboard cards are incomplete.
- About 115 help articles were not read (mostly payroll detail, connector troubleshooting and CSV formats).
- Puzzle's internal architecture, queueing, model providers and the mechanism behind its dual-basis ledger are not public. Section 5 onward is independent design.
- Puzzle's own pages disagree on several figures (customer count, automation rate, close-time savings, migration price). Where they conflict, the pricing page and help center were preferred over older pages.

## Main sources

- Marketing: `puzzle.io` home, `/pricing`, `/ai-suite`, `/ai-close`, `/accuracy-ai`, `/accrual-automation`, `/revenue-recognition`, `/invoicing`, `/integrations`, `/api-mcp`, `/security`, `/quickbooks`, `/xero-alternative`, `/services`
- Help center: `help.puzzle.io` (quick start, integrations, transactions, rules, chart of accounts, general ledger, journal entries, reconciliation, monthly checklist, locked periods, revenue recognition, prepaid expenses, fixed assets, bills, invoicing, cash definitions, MRR and ARR, financial statements, user permissions, AI Close, MCP setup)
- API: `puzzle-api.readme.io` (welcome, getting started, scopes, transactions, errors, income statement reference)
- Press and interviews: TechCrunch (February 2023), VentureBeat (November 2024), General Catalyst's company story, a 2026 founder interview on Latka, Dealroom (September 2026)
