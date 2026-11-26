# Puzzle's site steers self-serve buyers toward sales

**UX research, reverse-engineering and competitive-analysis case study of Puzzle (puzzle.io), as of 24 November 2026**

Puzzle has a quick self-serve entry (one click from any page to a three-field sign-up screen with Google sign-in), but its public site consistently points visitors at the slower, sales-led path instead. The pricing page opens on the services tab, so a visitor sees a $171 bundle and "Talk to us" before the $30 software plan; the home hero has no "Try for free" button; and the visually primary "Book a demo" leads to a booking form with nine required fields ([Puzzle pricing](https://puzzle.io/pricing), [Home](https://puzzle.io/), [cal.com booking page](https://puzzle.cal.com/puzzle-team/puzzle-introduction)). The same offer is priced at $99 on one page and $171 on another, migration is "free" on two pages and $149 on four, and the trial is "14-day" on the home page but has no stated length on the pricing page. Recovery and accessibility basics have concrete defects: the 404 page's only recovery button is dead, navigation dropdowns and pricing tabs lose their keyboard focus outline, and the home page has no skip link or main landmark. These problems matter more in late 2026 than they would have a year earlier, because Digits offers a one-field sign-up, Mercury launched a $35 ledger inside the bank, Pilot sells AI bookkeeping from $99, and QuickBooks added a free tier. Everything in this study comes from public pages, public help documentation and secondary sources; no users were interviewed, nothing was tested with users, and the logged-in product was never seen. Personas, journeys and emotional curves are therefore hypotheses, and the product behaviour described is reconstructed from help articles read through a summariser. The highest-value next steps are a handful of low-effort fixes on the public site and a primary research programme to test the in-product hypotheses about AI explainability and migration.

---

## 1. Project introduction

This case study reverse-engineers the public experience of Puzzle, an AI-native accounting platform for US startups and small businesses, and compares it with seven direct and four indirect alternatives. It was produced as an unsolicited, outside-in portfolio study; Puzzle did not commission it and gave no access.

| Item | Detail |
|---|---|
| Subject | Puzzle (Puzzle Financial, Inc.), marketing site puzzle.io, app at app.puzzle.io, help centre at help.puzzle.io |
| Platform | Web. No official source mentions a native mobile app ([Help centre](http://help.puzzle.io/en/)) |
| Industry | Fintech / accounting SaaS, US market |
| Study date | Evidence collected 23–24 November 2026 |
| Scope | Public site IA, navigation, pricing and conversion flows; documented in-app workflows; audience and review evidence; competitive comparison |
| Out of scope | Logged-in product, account creation, form submission, user research with participants, performance benchmarking |
| Deliverable | 35-section research report with proposed improvements and a validation plan |

The study has one design constraint that shapes every section: what was seen is kept apart from what was read, and both are kept apart from what is proposed. Section 5 explains the evidence tags used throughout.

## 2. Product overview

### 2.1 Background

Puzzle was started around the end of 2019 by Sasha Orloff and John Cwikla, incubated with General Catalyst, and launched publicly on 16 February 2023 with a $15M Series A ([TechCrunch](https://techcrunch.com/2023/02/16/puzzle-is-building-a-modern-accounting-package-for-todays-api-enabled-startups/)). A $30M round followed on 14 November 2023, bringing the company's own stated total to $50M; PitchBook and CB Insights list $52.1M and $65.21M, so the total is uncertain ([Puzzle blog](https://puzzle.io/blog/puzzle-raises-an-additional-30m-to-fuel-a-new-era-of-ai-powered-accounting)). No later round was found.

Two 2026 events define the company this study looks at. On 9 July 2026 Puzzle announced an AI Suite (Chat, Cowork, Close) ([Puzzle blog, AI Suite](https://puzzle.io/blog/puzzle-launches-ai-suite)). On 2 September 2026 Accrual agreed to acquire Puzzle's accounting-firm technology and business; Orloff joined Accrual, and the remaining company relaunched as "Puzzle 2.0" under a new CEO, Ozgur Uzuner, with Jason Mitchell as CTO ([CPA Practice Advisor](https://www.cpapracticeadvisor.com/?p=189565), [Puzzle blog, Puzzle 2.0](https://puzzle.io/blog/introducing-puzzle-2-0)). **No announcement that the Accrual deal closed was found.** "Puzzle 2.0" is also the name of an older Product Hunt product launch, so the term is ambiguous.

### 2.2 Purpose and vision

The About page states the mission as making accounting "trustworthy, effortless, and useful" for startups and small businesses ([About](https://puzzle.io/about)). The 2026 positioning is human-in-the-loop AI: the AI Suite announcement says nothing posts without a human's sign-off ([Puzzle blog, AI Suite](https://puzzle.io/blog/puzzle-launches-ai-suite)).

### 2.3 Problem solved

Puzzle targets companies whose books are late, opaque or expensive to maintain. Its own customers describe the prior setup as QuickBooks plus a bookkeeper plus Excel, with numbers arriving only when a bookkeeper or CFO delivers them ([Puzzle testimonials](https://puzzle.io/testimonials), [Product Hunt](https://www.producthunt.com/products/puzzle/reviews)). These are vendor-selected and launch-community voices, not a representative sample.

### 2.4 Value proposition, target market and USP

| Element | Summary | Tag |
|---|---|---|
| Value proposition | Books that stay current through direct integrations and AI categorisation, with startup metrics (burn, runway, ARR) and optional human bookkeeping on top | [Documented] |
| Target market | US legal entities with US bank accounts, USD only; C-Corps, LLCs, S-Corps; startups and small businesses ([Help: non-US companies](http://help.puzzle.io/en/articles/8441394-does-puzzle-work-for-non-us-companies), [llms.txt](https://puzzle.io/llms.txt)) | [Documented] |
| Stated scale | "10,000+ companies" on most pages; "7,000+ companies and firms" on /for-accounting-firms and in September 2026 press. **The figures conflict; both originate with the vendor** | [Observed] / [Secondary] |
| USP | The only option in the set studied that combines its own ledger, self-serve entry, public software pricing and an optional human layer (see section 22) | [Inferred] |
| Guarantee | "50% faster month-end close or your money back", with conditions (onboarding call within 7 days, live integrations, single entity) ([Puzzle pricing](https://puzzle.io/pricing)) | [Documented] |

### 2.5 Business goals

Puzzle does not publish goals. From observable behaviour, the site is optimised to sell services on top of software: the pricing page defaults to the services tab and "Book a demo" is the first and darkest button on almost every page [Inferred]. The co-founder said in March 2026 that most new customers came through partner channels, mainly accounting firms, and that the company crossed $1M ARR in 2025 ([GetLatka interview](https://getlatka.com/companies/puzzle.io/interviews/puzzleio-sasha-orloff-2026)); that channel is the part being sold to Accrual.

### 2.6 Core functionality and features

All items below are [Documented] from help articles and vendor pages, not observed in the product.

| Area | What the documentation describes | Source |
|---|---|---|
| Data in | Direct integrations (Mercury, Brex, Ramp, Stripe, Gusto, Rippling, Deel, Bill.com, Meow and others) plus banks via Plaid | [Integrations](https://puzzle.io/integrations) |
| Categorisation | Rules and AI pre-categorise; user reviews and presses Confirm, which locks the transaction | [Confirm & Transaction States](http://help.puzzle.io/en/articles/8598085-confirm-transaction-states) |
| Reconciliation | Per account, months in order, to a $0.00 difference | [How to Reconcile](http://help.puzzle.io/en/articles/6986882-how-to-reconcile-bank-and-credit-card-accounts-in-puzzle) |
| Close | Seven-step Monthly Checklist; AI Close tasks; locked periods | [Monthly Checklist](http://help.puzzle.io/en/articles/8646694-the-monthly-checklist), [AI Close](http://help.puzzle.io/en/articles/15138987-month-end-close-with-ai-close) |
| Reporting | Cash Activity, P&L, Balance Sheet with drill-down; burn and runway cards | [Summary of Puzzle by Page](http://help.puzzle.io/en/articles/6987040-summary-of-puzzle-by-page) |
| Accrual | Stripe-based revenue recognition, prepaid and fixed-asset schedules; cash and accrual books on every plan | [Stripe rev rec](http://help.puzzle.io/en/articles/13563615-puzzle-stripe-integration-automated-revenue-recognition) |
| AI | Chat, Cowork, Close; metered by AI credits | [Buy AI credits](http://help.puzzle.io/en/articles/16225123-how-to-buy-more-ai-credits-in-puzzle) |
| MCP | Hosted server for Claude, ChatGPT and others; read-only by default, write opt-in, audit-logged | [MCP setup](http://help.puzzle.io/en/articles/15331316-how-to-setup-your-puzzle-mcp) |

Documented limits: US and USD only, no native consolidation, no inventory, no bill payment, no budgets, payroll ingested rather than run, and migrations that bring only summary history ([Migrating FAQs](http://help.puzzle.io/en/articles/8038955-migrating-to-puzzle-faqs), [Cash runway and forecasting](http://help.puzzle.io/en/articles/17631956-cash-runway-and-cash-flow-forecasting-in-puzzle)).

### 2.7 Business model

| Plan | Monthly | Annual (per month) | Seats | AI credits |
|---|---|---|---|---|
| Starter | $30 | $25 | 1 | 25 lifetime |
| Core | $72 | $60 | 5 | 25 lifetime |
| Complete ("Most popular") | $120 | $100 | Unlimited | 100 / month |
| Scale | $360 | $300 | Unlimited | 300 / month |

Source: [Puzzle pricing](https://puzzle.io/pricing) [Observed]. Yearly prices were read from page attributes and structured data; the toggle was not operated. Services sit on top of a subscription: Expert Reviewed adds $99 (shown as "$171" bundled with Core) and Full Service starts at $499 plus software, with bands by monthly expenses. Add-ons include migration ($149 per system), catch-up bookkeeping, tax filing, fractional CFO and controller. AI credit packs cost $25 to $100. There is a free trial but no free plan on the pricing page; older documentation still refers to "Free-plan companies", and a July 2025 roundup quotes a user calling the free tier generous, so plan structure changed during 2025–2026.

## 3. Problem statement

A founder or small-business owner who arrives at puzzle.io wanting to try the software cannot easily find a consistent answer to three questions: what it costs, how long the trial lasts, and what happens to existing books. The site answers each question differently on different pages and gives visual priority to a sales conversation. For people already inside the product, public evidence suggests (but cannot confirm) friction when correcting AI categorisation and when arriving with a QuickBooks mental model.

| Layer | Problem | Evidence strength |
|---|---|---|
| Public site | Self-serve path is de-emphasised; prices, trial and claims are inconsistent; labels and navigation are unstable; recovery and accessibility defects | Strong: directly observed |
| Conversion handoff | Four conversions leave to three other domains in new tabs with different visual styles | Strong: directly observed |
| In product | Overlapping concepts (two views, three close surfaces, categorised vs confirmed); AI corrections reported as hard | Weak to moderate: documentation plus a thin, partly second-hand review base |
| Market | Lower-friction and lower-price alternatives appeared in 2026 | Moderate: competitor pages observed, product quality not |

## 4. Project goals and objectives

| # | Goal | Objective | How this report meets it |
|---|---|---|---|
| G1 | Understand how Puzzle works | Reconstruct IA, flows and documented workflows | Sections 6, 14–17 |
| G2 | Understand who it serves | Build evidence-informed proto-personas and journeys | Sections 7–13 |
| G3 | Find usability problems | Audit public surfaces against named principles | Sections 20, 29, 30 |
| G4 | Position Puzzle against alternatives | Compare features, UX and journeys from observable evidence | Sections 22–28 |
| G5 | Recommend improvements | Trace each recommendation to a pain point and insight, then prioritise | Sections 31–34 |
| G6 | Define success | Metrics and measurement methods, with targets as hypotheses | Section 35 |

Non-goals: redesigning the product UI, judging accounting accuracy, or estimating revenue impact.

## 5. Research methodology

### 5.1 What was done

| Method | What it covered | Limits |
|---|---|---|
| Public-site inspection | puzzle.io as an anonymous visitor at 1440 x 900 and 375 x 812 emulation; header, footer, sitemap.xml (509 URLs), 29 pages checked for headings and alt attributes; computed contrast on the home page; keyboard Tab on the home page; 404 test | Subpages were read from markup, not visually; filters, sliders and toggles were not operated |
| Conversion-path inspection | First screens of sign-up, login, cal.com booking (form viewed, not submitted) and the chat link | **Sign-up observed only at its first screen**; nothing submitted |
| Help-documentation review | help.puzzle.io articles on onboarding, navigation, categorisation, reconciliation, close, integrations, permissions, MCP | **Articles were read through an automated summariser; UI labels need verification against the live articles and the product** |
| Secondary research | Trade press, vendor blogs, published surveys on accountants and small-business owners | Several sources seen as search snippets only |
| Review mining | G2, Product Hunt, Capterra, a CPA review blog, a feedback roundup | Very thin base (see 5.3) |
| Competitor inspection | Public sites of QuickBooks Online, Xero, Digits, Zeni, Pilot, Kruze, Bench, Mercury; sign-up or contact forms viewed | QuickBooks blocked the browser after one page |

### 5.2 What was not done

No interviews, no surveys, no usability tests, no diary studies, no analytics access, no logged-in product access for Puzzle or any competitor, no screen-reader testing, no automated accessibility scan, and no performance benchmarking. Nothing in this report is a user-research finding.

### 5.3 Caveats that travel with every section

- **Thin independent review base.** G2 shows 3.8 from 3 reviews (seen as a search snippet; the page returned 403). Capterra shows 0 reviews. Product Hunt shows 5.0 from 33 reviews, mostly from 2023, and several reviewers also appear on Puzzle's testimonial page ([G2](https://www.g2.com/products/puzzle-financial-inc-puzzle/reviews), [Capterra](https://www.capterra.com/p/10028909/Puzzle/), [Product Hunt](https://www.producthunt.com/products/puzzle/reviews)).
- **Customer counts conflict** (7,000+ vs 10,000+).
- **September 2026 Accrual deal** and the Puzzle 2.0 relaunch: close unconfirmed; firm-facing features still in the help centre may be transitional.
- **QuickBooks site UX is largely unobserved** because of bot protection (HTTP 403 after the first page).
- **Logged-in product never observed**; in-app labels come from summarised help articles.
- The browser session for competitor sites appeared to be outside the US; all sites were running Black Friday promotions, so list prices are used.

### 5.4 Evidence tags

| Tag | Meaning |
|---|---|
| [Observed] | Seen directly on a public page or in its markup on 23–24 November 2026 |
| [Documented] | Stated in vendor help articles or vendor marketing; a vendor claim, not verified |
| [Secondary] | Reported by a third party (press, review site, survey, blog); "snippet-only" is noted where the page itself could not be opened |
| [Inferred] | The analyst's reasoning from the evidence above |
| [Hypothesis] | A proposition to test with primary research; not evidence |

Tags appear where the distinction changes how much weight a statement deserves. Scores in sections 13, 25 and 33 are analyst judgements and say so.

## 6. Product reverse engineering

### 6.1 How it works

The documented core loop is: data syncs in, rules and AI pre-categorise, the user reviews and presses Confirm, each account is reconciled to a $0.00 difference, the checklist or AI Close tasks are run, and the period is locked [Documented]. AI features propose and wait for confirmation; MCP writes are opt-in and audit-logged ([Puzzle API & MCP](https://www.puzzle.io/api-mcp)).

### 6.2 Navigation and layout: public site [Observed]

| Element | Existing behaviour |
|---|---|
| Announcement bar | One dismissible link to /api-mcp on every page; copy shortened at 375 px |
| Header (1440 px) | Logo; dropdowns Product (6 items + featured card), Companies (2), Resources (9); links Accounting Partners, QuickBooks Alternative, Pricing; actions Book a demo, Try for free, Sign in |
| Dropdown behaviour | Open on click or Enter, not hover; open mega menu dims and blurs the page |
| Header (375 px) | Logo, Try for free, 32 x 32 hamburger; accordion menu in a different order from desktop; Resources has 6 links, not 9 |
| Footer | Five columns (Product 8, Companies 2, Resources 11, Support 4, Company 6) plus legal row |
| Page skeleton | Hero with CTA trio, "10,000+ companies trust Puzzle" strip, feature sections, one dark violet band, proof, final CTA, FAQ |
| Home sections | Hero, stat cards, two-offer cards, AI suite band, services, "How much help do you want?" selector, platform and integrations, guarantee banner, stories carousel, migration, firms banner, final CTA, FAQ |

Source: [Home](https://puzzle.io/). The site is built in Webflow, with about 20 third-party tracking services and 116 requests on the home page.

### 6.3 Navigation and layout: app [Documented, not observed]

| Element | Documented behaviour |
|---|---|
| Two views | Simple (default for founders) and Advanced (default for accountants), switched via "View" at the bottom of the sidebar |
| Simple view | Inbox, Dashboard, Reports, Transactions, Reconciliation, Close Checklist, Integrations, Settings, plus Rules, Bills, Invoices |
| Advanced view | Adds Accounting, Revenue, Expenses, Analysis, Downloads and an AI Suite group |
| Same object, two paths | Rules, Reconciliation and Bills sit at different paths in each view |

Source: [Summary of Puzzle by Page](http://help.puzzle.io/en/articles/6987040-summary-of-puzzle-by-page). Sidebar order and icons are not specified in the documentation.

### 6.4 Interaction patterns, decision points and system feedback

| Pattern | Where | Tag |
|---|---|---|
| Tabs with deep links (`?tab=yourself`, `accounting`, `add-ons`) | /pricing | [Observed] |
| Plan selector plus expense slider producing one bundled price | /pricing services tab | [Observed in markup; slider not operated] |
| Self-selection cards ("How much help do you want?") | Home; all four link to plain /pricing | [Observed] |
| Row click opens a right-hand drawer (split, rule, assign, upload, comment) | Transactions | [Documented] |
| Batch select with bottom action bar | Transactions | [Documented] |
| Confirm locks; Unconfirm required before editing | Transactions | [Documented] |
| Live "Difference"; Complete disabled until $0.00; "Draft saved" | Reconciliation | [Documented] |
| Provenance labels (Suggested, Linked, User, Rule, AI) in place of a numeric confidence score | Transactions | [Documented] |
| Status labels (Active, Disconnected, "Up to date as of", "Reconciled through", Pending/Active invites) | Integrations, reports, settings | [Documented] |
| Thumbs up/down on AI outputs | AI Close | [Documented] |

Key decision points for a visitor are: software or services; which plan; trial or demo. For a user they are: accept or correct a suggestion; confirm now or later; reconcile manually or with an AI task; lock the period.

### 6.5 Conversion and engagement mechanisms

| Mechanism | Detail | Tag |
|---|---|---|
| Try for free | Header on every page; 1 click to app.puzzle.io/signup, which redirects to auth.puzzle.io; 3 fields (1 required), Google and Rippling sign-in | [Observed] |
| Book a demo | Header, hero and body; cal.com; slot plus 9 required inputs | [Observed] |
| Chat with an expert | start-chat.com link that redirected into Slack in the test browser | [Observed]; experience without a Slack session unknown |
| See Puzzle in action | /see-puzzle offers demo, sandbox (demo.puzzle.io/demo) or video library | [Observed] |
| Guarantee | 50% faster close or money back; terms in a tooltip | [Observed] |
| Reminder emails | "Your recent transaction needs categorizing"; can be disabled | [Documented] |
| Brex one-click setup | Account created from the Brex dashboard | [Secondary] ([VentureBeat](https://venturebeat.com/technology/brex-turns-accounting-into-a-one-click-setup-with-puzzle-integration-for)) |
| AI credit packs | Usage-based upsell | [Documented] |

### 6.6 Strengths (existing)

| # | Strength | Evidence |
|---|---|---|
| S1 | Short self-serve entry: 1 click, 1 required field, social sign-in | [Observed] |
| S2 | Disciplined visual system: three typefaces with fixed roles, near-monochrome base, one dark band per page, almost no motion | [Observed] (home page only) |
| S3 | Body text and button contrast is high (7.57:1 to 19.71:1 on measured pairs) | [Observed] |
| S4 | No horizontal overflow at 375 px; announcement copy shortened for phones | [Observed] |
| S5 | Public software pricing with deep-linkable tabs | [Observed] |
| S6 | Human-in-the-loop model: propose, confirm, audit log | [Documented] |
| S7 | Low-commitment evaluation options: sandbox and demo library | [Observed] |
| S8 | Objection handling in layout: price on offer cards, guarantee banner, FAQ on every sales page | [Observed] |

### 6.7 Weaknesses (existing)

| # | Weakness | Evidence |
|---|---|---|
| W1 | Pricing opens on the services tab; no comparison table; limits of lower plans unstated | [Observed] |
| W2 | "Try for free" missing from the hero of the home page, /ai-suite, /services and /quickbooks-migration | [Observed] |
| W3 | Inconsistent prices, trial terms, claims and labels across pages | [Observed] |
| W4 | No visible site search; 100+ partner cards with no filter | [Observed] |
| W5 | About 29 orphan pages, duplicate pages for the same intent | [Observed]; in-body links only sampled |
| W6 | 404 "Home" button and two other links point to `#` | [Observed]; 404 tested with a scripted click |
| W7 | Focus outline removed on dropdown toggles, tabs and the menu button; no skip link; no main landmark on home | [Observed] |
| W8 | Conversions leave to three other hosts in new tabs with a different visual theme | [Observed] |
| W9 | History migration is paid, human-run and summary-only | [Documented] |
| W10 | Reports of AI corrections being hard to make and of buggy reporting | [Secondary]; thin, partly second-hand |

Proposed improvements are kept out of this section and appear in sections 16, 17 (simplifications), 31 and 32.


## 7. User research

No primary research exists for this study. This section sets out what public evidence suggests about users, which methods would test it, and the research questions and hypotheses that follow. Nothing here is a finding from participants.

### 7.1 What public evidence suggests

| Dimension | Evidence-informed reading | Basis |
|---|---|---|
| Needs | An always-current answer to "how much runway do I have"; investor-ready statements; hours back; someone accountable for correctness | [Inferred] from Product Hunt praise for burn, runway and MRR views (at least 12 reviewers) and survey data on owners wanting to hand off bookkeeping ([Product Hunt](https://www.producthunt.com/products/puzzle/reviews), [Adobe Express, snippet-only](https://www.adobe.com/express/learn/blog/survey-small-business-owners-wear-many-hats)) |
| Motivations | Leave QuickBooks, Pilot or Bench; stop waiting on a bookkeeper for numbers | [Secondary]; vendor-selected and launch-community voices |
| Behaviours | Founders judge on visibility (dashboards); accountants and migrating small businesses judge on control (corrections, memos, filters, report depth) | [Inferred] from the contrast between 2023 Product Hunt reviews and 2026 G2 reviews |
| Frustrations | Correcting AI categorisation; unexplained suggestions; learning curve from QuickBooks Online; buggy reporting; missing basics such as a memo field | [Secondary]; 1 second-hand Reddit remark, 1 CPA reviewer, 1 competitor blog, 2–3 G2 snippets ([Beancount.io](https://beancount.io/blog/2025/07/27/puzzle-io-user-feedback-analysis), [The Digital Merchant](https://thedigitalmerchant.com/?p=61877)) |
| Goals | Close faster; raise money; file taxes without clean-up | [Inferred] |
| Decision-making | Recommendation from investors, accelerators, accountants and fintech partners; the co-founder said most new customers came via partners in early 2026 | [Secondary] ([GetLatka interview](https://getlatka.com/companies/puzzle.io/interviews/puzzleio-sasha-orloff-2026)) |
| Technology use | API-first finance stack: Mercury, Brex, Ramp, Stripe, Gusto, Rippling | [Documented] from the integration set |
| Digital literacy | High general digital literacy among founders, low accounting literacy; accountants the reverse on AI inside the ledger | [Hypothesis]; no dataset found |
| Context of use | Desktop web for bookkeeping and close; glanceable checks elsewhere | [Hypothesis]; no reliable device data found |

Published survey context: 89% of 350 US business owners want transparency about where AI is used in their accounting, and only 2% reject AI outright ([Karbon client trust report 2026](https://karbonhq.com/resources/client-trust-report-2026-karbon/)). Among accountants, 83% are optimistic about AI while scepticism and data-security concern rose year on year, and only 23% use AI for data visualisation and reporting ([IT Brief Australia](https://itbrief.com.au/story/accountants-embrace-ai-tools-as-scepticism-increases)). No survey of early-stage founders' bookkeeping habits was found; founder evidence is advisory content from firms that sell services.

### 7.2 Suitable research methods

| Method | Purpose | Participants | Priority |
|---|---|---|---|
| Semi-structured interviews | Switching triggers, trust thresholds, decision process | 6–8 founders, 6–8 migrating owners, 5–6 accountants | First |
| Moderated usability test, public site | Find price, trial and migration answers; choose a path | 8–10 prospects, including 2 keyboard or screen-reader users | First |
| Moderated usability test, trial account | Connect, categorise, correct an AI suggestion, reconcile | 8–10 new users | First |
| Funnel analytics review | Where visitors drop between pricing, sign-up and first sync | Puzzle's own data | First |
| Support-ticket and chat-log analysis | Frequency of error and confusion themes | Puzzle's own data | Second |
| Diary study across one month-end | Close workflow, overlap between close surfaces | 6–8 active users | Second |
| Survey of trial users who did not convert | Reasons for abandonment | Puzzle's own list | Second |
| Accessibility audit with assistive technology | WCAG 2.2 AA conformance of site and app | Specialist plus 3–4 disabled users | First |
| Tree test and card sort | Validate the proposed IA and the "partner" label family | 30–50 remote participants | Second |

### 7.3 Proposed research questions

| ID | Research question |
|---|---|
| RQ1 | What do first-time visitors expect to see when they click "Pricing", and how long do they take to find the software price? |
| RQ2 | Which first action do self-serve-minded visitors choose from the hero, and why? |
| RQ3 | What do prospects believe the trial includes, how long it lasts and whether a card is needed? |
| RQ4 | What do migrating QuickBooks users expect to arrive in Puzzle, and how do they react to summary-only history? |
| RQ5 | How do users decide whether to trust an AI-suggested category, and what do they do when it is wrong? |
| RQ6 | Do users understand the difference between categorised and confirmed, and between the three close surfaces? |
| RQ7 | How do invited accountants experience the first session in Advanced view? |
| RQ8 | What recovery steps do users attempt when a bank connection breaks, before contacting support? |
| RQ9 | How much does own-ledger lock-in concern buyers after the Bench shutdown? |
| RQ10 | Where do keyboard and screen-reader users get blocked on the public site and in the app? |

### 7.4 Hypotheses

| ID | Hypothesis | Would be supported by | Linked insight |
|---|---|---|---|
| HY1 | Defaulting /pricing to the services tab reduces sign-up starts among self-serve visitors | A/B test on default tab; usability test RQ1 | I-01 |
| HY2 | Visitors who see different prices or trial terms on two pages lose confidence and delay sign-up | Interviews; exit survey | I-02 |
| HY3 | A nine-required-field demo form deters early founders who would accept a shorter one | Form analytics; A/B test | I-01 |
| HY4 | Users correct AI suggestions less often than they disagree with them because the correction path costs effort | Trial usability test; event data on Unconfirm | I-06 |
| HY5 | Founders and accountants need different default density and vocabulary, and the Simple and Advanced split only partly delivers this | Usability test RQ6, RQ7 | I-07, I-09 |
| HY6 | Migration expectations (full transaction history) do not match delivery (monthly summary entries) | Interviews with migrated customers | I-08 |
| HY7 | A visible data-export and continuity statement raises willingness to adopt a non-QuickBooks ledger | Concept test | I-10 |
| HY8 | Keyboard users cannot reliably operate the header dropdowns and pricing tabs | Assistive-technology audit | I-05 |

## 8. User demographics and psychographics

No verified data exists on Puzzle's customer split by stage, industry, headcount or plan. The table combines documented constraints with inference.

| Attribute | Reading | Tag |
|---|---|---|
| Geography | United States; US entity and US bank account required; a niche of non-US founders with US entities | [Documented]; niche from one vendor testimonial |
| Company type | C-Corps, LLCs, S-Corps; service and software businesses; not inventory-heavy | [Documented] |
| Company size | "Up to $35 million in annual revenue" (September 2025) | [Secondary] ([VentureBeat](https://venturebeat.com/technology/brex-turns-accounting-into-a-one-click-setup-with-puzzle-integration-for)) |
| Roles | Founder, CEO, co-founder, COO on the testimonial page; four accounting or bookkeeping providers among roughly 29 named people | [Observed] on [Puzzle testimonials](https://puzzle.io/testimonials) |
| Prior tools | QuickBooks, Pilot, Bench, Excel with a bookkeeper | [Secondary] |
| Age, education, income | Unknown; not published | Unknown |
| Accountant population | "A couple hundred accounting firms" and over 1,200 bookkeepers (March 2026) | [Secondary]; pre-dates the Accrual deal |

| Psychographic trait | Founders | Small-business owners | Accountants and bookkeepers |
|---|---|---|---|
| Attitude to accounting | A chore that blocks other work | A cost and a worry | A craft with professional liability |
| Attitude to AI | Curious; at risk of blind trust | Accepting if a human stays accountable | Frequent users of general AI tools, wary of AI posting to the ledger |
| Value sought | Visibility and speed | Time back and accountability | Control, audit trail, capacity |
| Risk sensitivity | Due diligence and fundraising | Tax time and cash | Client errors and reputation |
| Basis | [Inferred] from reviews | [Inferred] from Karbon and owner surveys | [Inferred] from Karbon and Intuit surveys |

## 9. Audience segmentation

| Segment | Who | Why this rank | Main job | Key difference |
|---|---|---|---|---|
| Primary | US early-stage startup founders and their first operations or finance hire | The site's lead audience page, the integration set and nearly all testimonials | Know burn and runway daily; produce investor-ready books | Low accounting literacy, high tolerance for new tools, low tolerance for setup effort |
| Secondary | Small-business owners and office managers, often migrating from QuickBooks Online | A dedicated audience page; the 2026 G2 reviewers; Puzzle's expansion since November 2024 | Get accurate books with less time and a person to ask | QuickBooks mental model; judge on parity and control; more likely to buy Expert Reviewed |
| Tertiary | Outside accountants, bookkeepers and partner firms; and readers of outputs such as investors, lenders, auditors and tax preparers | The firm business is being sold to Accrual, but invited accountants and a small partner network remain | Close client books quickly with control; rely on the numbers | Expert users of Advanced view; infrequent per client; never chose the tool themselves in many cases |

The ranking reflects Puzzle after September 2026. Before the Accrual deal, accounting firms were arguably a primary segment and the main acquisition channel [Secondary]. Which firm-facing features remain is not confirmed.

## 10. User personas

All three are **hypothetical, evidence-informed proto-personas**. They were built from public reviews, vendor testimonials, documented product constraints and published surveys, not from interviews. Every quote is **illustrative**, written by the analyst, and attributed to no real person. Each persona needs validation (section 7.2).

### 10.1 Primary proto-persona: Maya Okafor, seed-stage founder

| Field | Detail |
|---|---|
| Status | Hypothetical proto-persona; not a real person |
| Profile | Co-founder and CEO of a 9-person B2B SaaS startup that raised a seed round |
| Age | 31 |
| Occupation | Founder and CEO; does finance herself with a part-time freelance bookkeeper |
| Education | Bachelor's degree in computer science |
| Location | Austin, Texas |
| Technology usage | Mercury, Ramp, Stripe, Gusto, Slack, Notion; uses Claude or ChatGPT daily |
| Digital behaviour | Signs up for tools without talking to sales; reads docs before booking calls; abandons anything that needs more than one sitting to set up |
| Background | Started on QuickBooks set up by a bookkeeper; receives statements weeks after month-end; keeps a separate runway spreadsheet |
| Goals and motivations | Know burn and runway on any day; send investor updates without waiting; be diligence-ready for Series A |
| Needs and expectations | A clear price, a real trial, connections to her existing stack, numbers she can read without accounting training |
| Frustrations | Late numbers; paying for a tool and a person and a spreadsheet; not knowing whether a figure is right |
| Challenges | Low accounting literacy; cannot spot a wrong entry; little time |
| Behavioural patterns | Checks metrics weekly; batches categorisation at month-end; delegates when a task feels like accounting |
| Preferred features | Burn and runway cards, auto-categorisation, drill-down from statements, Stripe revenue recognition, MCP connection to her assistant |
| Technology preferences | Web app on a laptop; Google sign-in; Slack notifications |
| Illustrative quote | "I just want to open a tab and know how many months we have left." |
| Usage scenario | After a board meeting she compares tools, opens Puzzle's pricing page, wants to start a trial that evening and see a first dashboard before bed |
| Functional needs | Connect bank, card, Stripe and payroll in one session; see statements; invite her bookkeeper |
| Emotional needs | Confidence that the numbers will hold up in front of investors; no feeling of being sold to |
| Behavioural characteristics | Self-serve, impatient, trusts defaults, at risk of confirming AI suggestions without review |
| Evidence base | Product Hunt founder reviews; testimonial roles; integration set; [Inferred] risk of blind trust from trust literature |

### 10.2 Secondary proto-persona: Daniel Reyes, small-business owner migrating from QuickBooks

| Field | Detail |
|---|---|
| Status | Hypothetical proto-persona; not a real person |
| Profile | Owner of a 14-person digital marketing agency; five years on QuickBooks Online |
| Age | 44 |
| Occupation | Owner and managing director; an office manager does day-to-day bookkeeping |
| Education | Bachelor's degree in business |
| Location | Columbus, Ohio |
| Technology usage | Chase business account, Amex, Gusto, Bill.com, Stripe for retainers, Google Workspace |
| Digital behaviour | Compares on price and reviews; wants to speak to a person before moving the books; reads the FAQ |
| Background | QuickBooks price rises and interface changes pushed him to look around; his CPA files taxes once a year |
| Goals and motivations | Accurate monthly books with less effort; a named person who answers questions; no disruption at tax time |
| Needs and expectations | To know exactly what moves across from QuickBooks, what it costs in total, and how long it takes |
| Frustrations | Conflicting prices; learning a new vocabulary; features he relied on missing or in a different place |
| Challenges | Five years of history; AP and payroll in use, which rules out Expert Reviewed per its eligibility list; a bank connected through Plaid rather than a direct integration |
| Behavioural patterns | Reviews P&L monthly; his office manager categorises weekly; calls support when stuck |
| Preferred features | Rules, reconciliation, P&L by class, bills, 1099 tracking, human bookkeeping service |
| Technology preferences | Desktop web; phone or chat support; email summaries |
| Illustrative quote | "Tell me what it costs all-in and what happens to my last five years, and I'll decide." |
| Usage scenario | He reads the QuickBooks alternative page, opens pricing, uses the services slider, then books a demo to ask about migration |
| Functional needs | Migration with a clear scope; parity for reports he uses; role-based access for his office manager and CPA |
| Emotional needs | Reassurance that he is not taking a risk with the books; respect for what he already knows |
| Behavioural characteristics | Cautious, comparison-driven, sales-assisted, judges the product on control and parity |
| Evidence base | 2026 G2 reviews (snippet-only): "learning curve when coming from QBO", "Some Reporting Features Are Buggy"; Expert Reviewed eligibility rules; migration FAQ |

### 10.3 Tertiary (edge-case) proto-persona: Priya Raman, outside bookkeeper with low vision and infrequent use

| Field | Detail |
|---|---|
| Status | Hypothetical proto-persona; not a real person |
| Profile | Independent bookkeeper with 22 clients; three of them moved to Puzzle and invited her |
| Age | 52 |
| Occupation | Self-employed bookkeeper; former controller |
| Education | Bachelor's degree in accounting |
| Location | Sacramento, California |
| Accessibility need | Low vision. Works at 200% browser zoom with a screen magnifier, relies on keyboard navigation and a clearly visible focus indicator, and prefers dark mode |
| Usage frequency | Infrequent per client: one or two sessions a month for each Puzzle client around month-end |
| Technology usage | QuickBooks Online Accountant daily; Excel; Karbon; ChatGPT for drafting emails |
| Digital behaviour | Keyboard-first; uses browser find; bookmarks deep pages; forgets rarely used interfaces between sessions |
| Background | Did not choose Puzzle; her clients did. Needs to close in a tool she opens a few times a month |
| Goals and motivations | Close each client's month accurately in the time she has budgeted; keep a clean audit trail |
| Needs and expectations | Find the ledger objects she knows (GL, journal entries, reconciliations); see why the AI chose a category; undo safely |
| Frustrations | Objects at different paths than the help article says because of the view she is in; controls with no visible focus; relearning each month |
| Challenges | Infrequent use; three close-related surfaces; AI suggestions without a stated reason; small touch targets and low-contrast labels |
| Behavioural patterns | Works chronologically; reconciles before reviewing categories; exports to Excel to double-check |
| Preferred features | Advanced view, reconciliation with statement upload, locked periods, audit log, rules, keyboard-operable tables |
| Technology preferences | Desktop, large monitor, dark theme, keyboard shortcuts |
| Illustrative quote | "If I can't see where my cursor is, I can't sign off on the books." |
| Usage scenario | On the fifth business day she accepts a client's invite, logs in, and has ninety minutes to reconcile two accounts and review the month |
| Functional needs | Predictable navigation; explanations for AI entries; bulk correction; export |
| Emotional needs | To feel in control and professionally safe; not to feel replaced |
| Behavioural characteristics | Expert, sceptical, methodical, low tolerance for hidden state |
| Evidence base | Documented Advanced view and invite flow; second-hand bookkeeper remarks; Karbon data on accountant scepticism; observed focus-outline and contrast defects on the public site. **Whether the app has the same accessibility defects is unknown** |

## 11. Stakeholder analysis

| Group | Stakeholder | Role | Responsibilities | Goals | Expectations | Needs | Influence | Involvement | Potential conflicts |
|---|---|---|---|---|---|---|---|---|---|
| Primary | Founders and owners (Maya, Daniel) | Buyer and user | Choose, pay, connect accounts, review and confirm | Current, trustworthy books | Clear price, fast setup | Consistent information; safe correction | High (they pay) | Daily to monthly | Want self-serve speed while the site prioritises sales calls |
| Primary | In-house bookkeeper or office manager | Daily user | Categorise, reconcile, chase documents | Finish the routine quickly | Parity with the prior tool | Rules, bulk actions, clear states | Medium | Weekly | Did not choose the tool; may resist change |
| Secondary | Outside accountants and bookkeepers (Priya) | Reviewer and closer | Reconcile, adjust, close, lock | Accurate close with an audit trail | Control over AI | Explainability, access, accessibility | Medium to high (can veto the tool) | Monthly | AI automation vs professional control; time spent learning an unchosen tool |
| Secondary | Investors, lenders, auditors, tax preparers | Readers of outputs | Rely on statements | Reliable, familiar reports | QuickBooks-style outputs | Exports, traceability | Medium (indirect) | Occasional | Expect QuickBooks; unfamiliar ledger raises questions |
| Internal | Executive team (CEO, CTO) | Direction | Strategy after the Accrual deal | Grow startup and small-business revenue | Services attach | Evidence for trade-offs | High | Continuous | Services revenue vs self-serve growth |
| Internal | Product and design | Build | Product UX, site UX | Usable, differentiated product | Research access | User data, priorities | High | Continuous | Speed of AI features vs fixing basics |
| Internal | Growth and marketing | Acquire | Site, SEO pages, campaigns, tracking | Leads and sign-ups | Freedom to add pages and tags | Attribution | High on the site | Continuous | Campaign pages and trackers vs IA coherence and performance |
| Internal | Sales and onboarding | Convert | Demos, qualification, onboarding calls | Qualified pipeline | Rich lead data | Qualification fields | Medium | Continuous | Long demo form vs visitor effort |
| Internal | Support | Resolve | Chat, help centre | Fewer avoidable tickets | Clear product states | Error-state design | Medium | Continuous | "Contact support" as default recovery vs self-service |
| Internal | Partner services team | Deliver services | Route clients to partner firms; bill | Capacity and quality | Eligible clients | Clear eligibility on the site | Medium | Continuous | Bundle pricing display vs transparency |
| Internal | Board and investors | Govern | Funding, oversight | Return | Growth, retention | Metrics | High | Periodic | Short-term revenue vs trust-building work |
| External | Integration partners (Mercury, Brex, Ramp, Stripe, Plaid, Gusto, Rippling, Deel, Bill.com) | Data sources and channels | Provide feeds, sometimes distribution | Their own retention | Reliable integration | API stability | High | Continuous | Mercury Books now competes directly; Brex chose other launch partners for its Accounting API |
| External | Partner accounting firms | Service delivery | Review, close, own the client relationship | Profitable engagements | Routed clients | Tooling, clear scope | Medium | Monthly | Firm judgement vs Puzzle's product defaults |
| External | Accrual | Acquirer of the firm business | Take over firm-specific technology | Firm market | Clean separation | Transition clarity | Medium | Transitional | Overlap or confusion about who serves firms |
| External | AI and MCP clients (Claude, ChatGPT and others) | Alternative interface | Connect via MCP | Platform usage | Stable server | OAuth, permissions | Low to medium | Growing | Assistants may become the main surface and bypass the UI |
| External | Regulators and standards bodies | Context | Privacy, accessibility, licensing rules | Compliance | Lawful consent, accessible services | Not applicable | Medium | Passive | Implied-consent cookie wording; no US rule specific to AI bookkeeping was found |

## 12. Stakeholder mapping

### 12.1 Influence vs interest matrix

| | Low interest | High interest |
|---|---|---|
| **High influence** | **Keep satisfied:** board and investors; integration partners (Mercury, Brex, Ramp, Stripe, Plaid); regulators | **Manage closely:** founders and owners; executive team; product and design; growth and marketing; outside accountants who can veto the tool |
| **Low influence** | **Monitor:** AI and MCP client platforms; Accrual; investors, lenders and auditors as readers | **Keep informed:** in-house bookkeepers; support; sales and onboarding; partner services team; partner firms |

Placement is the analyst's judgement [Inferred]; Puzzle's internal dynamics are not known.

### 12.2 How stakeholder needs shape UX decisions

| Stakeholder need | UX decision it drives | Tension to resolve |
|---|---|---|
| Founders want to start without a call | Make software plans and "Try for free" the default path for self-serve intent | Sales wants demos first |
| Sales needs qualification data | Collect it progressively after booking, not as nine required fields before | Lead quality vs completion |
| Marketing needs campaign pages | Give campaigns a governed home and retire or redirect old ones | Page count vs coherent IA |
| Accountants need control and explanations | Show the reason and source for each AI entry; make correction one step | Automation rate vs review time |
| Readers of outputs expect familiar reports | Provide standard exports and a short "how to read these books" note | Differentiation vs familiarity |
| Regulators and disabled users need access | Restore focus styles, landmarks, headings; publish an accessibility statement | Brand styling vs default browser behaviour |
| Partners can become competitors | Reduce dependence on any one bank or card channel in onboarding copy | Co-marketing vs neutrality |

## 13. User journey maps

The three maps are hypothesised journeys for the proto-personas. Pain points are tied to evidence (IDs from section 20); thoughts, emotions and scores are **illustrative estimates by the analyst, not measurements**. Emotional scores use 1 (very negative) to 5 (very positive). Stages inside the product rely on help documentation.

### 13.1 Maya Okafor (primary): from investor pressure to a first dashboard

**Scenario:** after a board meeting Maya decides to replace QuickBooks plus a spreadsheet. **Expectations:** find the price in a minute, start a trial tonight, see runway within the hour.

| Row | 1 Awareness | 2 Evaluation | 3 Pricing and plan | 4 Sign-up | 5 Onboarding to first books | 6 Monthly use | 7 Retention and expansion |
|---|---|---|---|---|---|---|---|
| Goal | Find a modern alternative | Check it fits her stack | Know what she will pay | Get in quickly | See real numbers | Keep books current | Be diligence-ready |
| Actions | Hears of Puzzle from an investor perk page or peer; opens the home page | Reads hero, AI suite section, integrations; opens /see-puzzle sandbox | Clicks Pricing; lands on services tab; finds "Do it yourself" tab | Clicks Try for free; new tab on auth.puzzle.io; enters email or Google | Connects Mercury, Ramp, Stripe, Gusto; reconciles; categorises; opens Reports | Confirms suggestions; runs checklist; checks runway card | Invites bookkeeper; considers Complete for revenue recognition; buys AI credits |
| Thoughts | "Is this for companies like mine?" | "It connects to everything I use." | "Why am I looking at $171 and 'Talk to us'?" | "Is this the 14-day trial? Do I need a card?" | "That was quick. Are these numbers right?" | "I'll trust the suggestion." | "Will investors accept non-QuickBooks books?" |
| Emotion | Curious | Encouraged | Confused | Uncertain | Relieved, slightly wary | Comfortable, at risk of over-trust | Mixed |
| Score (1–5, estimate) | 4 | 4 | 2 | 3 | 4 | 3 | 3 |
| Touchpoints | Referral, home page, announcement bar | Home, /integrations, /see-puzzle, demo.puzzle.io | /pricing tabs | Header button, auth.puzzle.io | App, Quick Start Guide, onboarding call (optional) | App, reminder emails, AI Chat | App settings, pricing, MCP |
| Pain points | PP-10 | PP-13 | PP-04, PP-12, PP-02 | PP-23, PP-07 | PP-19 | PP-20, PP-24 | PP-21, PP-02 |
| Opportunities | Put the self-serve action in the hero | One set of numbers | Open on software for self-serve intent | State trial terms on the sign-up screen | Show sync progress and what is still missing | Explain each suggestion | Portability statement and standard exports |
| Improvements | R-05 | R-14 | R-01, R-02, R-08 | R-09 | R-15 | R-11, R-12 | R-13 |

**Emotional curve (estimate):** 4 → 4 → 2 → 3 → 4 → 3 → 3. **Critical moments:** (1) the pricing page default tab, where a self-serve visitor meets a sales-led screen; (2) the sign-up screen, which says nothing about trial length, price or card; (3) the first wrong AI category, which decides whether she learns to review or confirms blindly.

### 13.2 Daniel Reyes (secondary): migrating five years of QuickBooks history

**Scenario:** Daniel is comparing QuickBooks alternatives after a price rise. **Expectations:** a clear all-in price, a migration that brings his history, and a person to talk to.

| Row | 1 Awareness | 2 Evaluation | 3 Pricing and plan | 4 Commitment (demo and sign-up) | 5 Migration and onboarding | 6 Monthly use | 7 Retention and expansion |
|---|---|---|---|---|---|---|---|
| Goal | Find a credible alternative | Confirm parity and migration | Get an all-in number | Talk to someone | Move the books safely | Run the month as before | Decide whether to stay |
| Actions | Searches "QuickBooks alternative"; lands on /quickbooks | Reads comparison, fit and not-fit lists, /quickbooks-migration | Uses plan selector and expense slider; reads add-ons and FAQ | Books a demo; fills nine required fields; later signs up | Books migration call; connects QuickBooks read-only; approves account mapping; waits 3–7 business days | Office manager categorises; he reviews P&L; CPA invited | Weighs gaps against time saved; considers Full Service |
| Thoughts | "They quote my QuickBooks plan price." | "Is migration free or $149?" | "Home said $99; this says $171." | "Why do you need my phone and domain to book a call?" | "Where are my old invoices and transactions?" | "Where did they put this report?" | "Is this stable enough for my business?" |
| Emotion | Interested | Doubtful | Confused | Mildly irritated | Anxious | Frustrated then settling | Uncertain |
| Score (1–5, estimate) | 4 | 3 | 2 | 2 | 2 | 3 | 3 |
| Touchpoints | Search, /quickbooks | /quickbooks-migration, /small-business | /pricing services tab, add-ons, FAQ | cal.com, sales call, auth.puzzle.io | Migration call, Integrations page, email | App Simple view, help centre, in-app chat | Pricing, support, his CPA |
| Pain points | — | PP-12 | PP-12, PP-22, PP-02 | PP-08, PP-07 | PP-01, PP-19 | PP-24, PP-03, PP-20 | PP-21, PP-13 |
| Opportunities | Keep the comparison current | One migration price everywhere | Show software plus service breakdown | Ask less before the call | Say what does and does not migrate before purchase | Map QuickBooks terms to Puzzle terms | Independent proof and reviews |
| Improvements | R-14 | R-02, R-10 | R-02, R-17 | R-06 | R-10, R-15 | R-12, R-11 | R-13 |

**Emotional curve (estimate):** 4 → 3 → 2 → 2 → 2 → 3 → 3. **Critical moments:** (1) discovering two migration prices and two service prices; (2) the demo form; (3) learning after purchase that history arrives as monthly summary entries without individual transactions, invoices, bills or vendors ([Migrating FAQs](http://help.puzzle.io/en/articles/8038955-migrating-to-puzzle-faqs)).

### 13.3 Priya Raman (tertiary, edge case): an invited bookkeeper closing a month she did not set up

**Scenario:** a client invites Priya to Puzzle; she has ninety minutes at month-end. **Expectations:** find reconciliations and the ledger, see what the AI did, close and lock.

| Row | 1 Awareness | 2 Evaluation | 3 Access | 4 Orientation | 5 Monthly close | 6 Hand-off | 7 Retention |
|---|---|---|---|---|---|---|---|
| Goal | Learn what the client moved to | Judge whether she can work in it | Get in | Find the ledger objects | Reconcile, review, lock | Give the client clean statements | Decide whether to recommend it |
| Actions | Receives the client's message; opens puzzle.io | Tabs through header; reads help centre; looks for an accountant page | Accepts email invite; logs in; passkey or Google | Lands in Advanced view; looks for reconciliations and the GL | Reconciles accounts in order; reviews AI entries; unconfirms and corrects; sets locked period | Exports reports; leaves comments | Compares effort with QuickBooks clients |
| Thoughts | "Another tool to learn." | "I can't see which menu I'm on." | "It says 'Sign in' here and 'Log in' there." | "The article says Reconciliation is in the sidebar; mine is under Accounting." | "Why did it choose this account?" | "Will their CPA accept this export?" | "Fine for simple clients, if I can see what I'm doing." |
| Emotion | Wary | Frustrated | Neutral | Disoriented | Tense, then satisfied at $0.00 | Cautious | Reserved |
| Score (1–5, estimate) | 3 | 2 | 3 | 2 | 3 | 3 | 3 |
| Touchpoints | Client email, home page | Header, /for-accounting-firms (not in nav), help centre | Invite email, auth.puzzle.io | App Advanced view, help articles | Reconciliation, Transactions, AI Close, locked period | Reports export, comments | Her own client roster |
| Pain points | PP-05 | PP-15, PP-16, PP-05, PP-06 | PP-14 | PP-24 | PP-20, PP-19 | PP-21 | PP-13 |
| Opportunities | A visible entry for invited accountants | Visible focus and landmarks | Consistent wording | One path per object across views | Reason and source on each AI entry | Standard export pack | Accessibility statement and accountant quick start |
| Improvements | R-07 | R-04 | R-05 | R-12 | R-11 | R-13 | R-04, R-13 |

**Emotional curve (estimate):** 3 → 2 → 3 → 2 → 3 → 3 → 3. **Critical moments:** (1) keyboard focus disappearing on the header dropdowns [Observed on the public site]; (2) the path mismatch between views [Documented]; (3) the first AI entry she disagrees with. Whether the in-app experience has the accessibility defects seen on the public site is unknown and is the first thing to test for this persona.

## 14. Existing information architecture

All statements in this section are [Observed] on the public site unless marked. Sources: [Home](https://puzzle.io/), [sitemap.xml](https://puzzle.io/sitemap.xml).

### 14.1 Content structure

The sitemap lists **509 URLs**, about 440 of them generated from CMS templates: 257 blog posts, 12 category pages, 16 author pages, 119 partner pages, 21 case studies and 14 integration pages. There are 52 top-level pages.

### 14.2 Main navigation

| Item | Type | Contents |
|---|---|---|
| Product | Dropdown (mega menu) | Puzzle Accounting Services, AI Suite, API / MCP, Integrations, Accrual Automation, Revenue Recognition; featured card Accuracy AI |
| Companies | Dropdown | Puzzle for Startups, Puzzle for SMBs |
| Resources | Dropdown | Featured article, Find accounting services, Help center, Contact support, Security, Blog & news, Customer stories, Partner rewards, Time saving calculator |
| Accounting Partners | Link | /accounting-partners |
| QuickBooks Alternative | Link | /quickbooks |
| Pricing | Link | /pricing |
| Book a demo, Try for free, Sign in | Actions | cal.com, app sign-up, app login; all open a new tab |

### 14.3 Secondary navigation

| Device | Where |
|---|---|
| In-page tabs | /pricing (three tabs, deep-linkable); home FAQ (two tabs) |
| Jump links | /pricing Add-ons ("One-off work", "Ongoing support"); /ai-suite ("Explore Chat", "Explore Cowork") |
| Table of contents | Blog posts and case studies |
| Breadcrumbs | None found on blog, integration detail, case study, partners or sitemap pages |
| Announcement bar | One campaign link on every page |

### 14.4 Categories and content grouping

| Group | Pages | Grouping issue |
|---|---|---|
| Product | /services, /ai-suite, /api-mcp, /integrations, /accrual-automation, /revenue-recognition, /accuracy-ai, /invoicing | Invoicing is in the footer but not the header; /ai-close and /api are live but unlinked |
| Audiences | /solutions/startup, /small-business, /for-accounting-firms | Only one audience page uses /solutions/; the firms page has no header or footer link |
| Comparison | /quickbooks, /quickbooks-migration, /pilot-alternative, /bench-alternative, /kruze-alternative | /xero-alternative and /digits-alternative are unlinked |
| Proof | /customer-stories with /case-studies/* | Listing and detail slugs differ; /testimonials is unlinked |
| Resources | /blog, /partners, /partner-rewards, /time-savings-calculator | Lead magnets and guides are unlinked |
| Company | /about, /security, /legal/* | FAQs live under /legal/ |

### 14.5 Page relationships

Listing-to-detail relationships exist for blog, integrations, customer stories and partners. Cross-links from product pages point to /pricing with a tab parameter. The home page links to /for-accountants, which redirects to /for-accounting-firms. /see-puzzle links to a noindex /demo-library and to an external sandbox.

### 14.6 Footer navigation

Five columns: Product (8), Companies (2), Resources (11), Support (4), Company (6), then a legal row with Privacy policy, Services terms and Platform terms. The footer is the only route to the comparison pages for Pilot, Bench and Kruze, to QuickBooks migration, About, Careers, "How it works", FAQs and the Partners directory.

### 14.7 Search and filtering

| Page | Filters | Search | Pagination |
|---|---|---|---|
| /blog | 12 category checkboxes ("Startup Accounting" listed twice) | None | Load more |
| /integrations | 6 category radios, clear control | "Search integrations..." | None; 14 items |
| /customer-stories | 2 type checkboxes | Text search | Load more; 21 stories |
| /partners | None | None | None; 100 cards rendered against 119 URLs in the sitemap |
| /search | Blog category checkboxes | Site search field | Not observed |

There is no search input in the header, footer or home page. A /search page exists but no link to it was found, and its H1 is unrelated to search. Filters were read from markup and not operated.

### 14.8 Account architecture

| Host | Purpose | Tag |
|---|---|---|
| puzzle.io | Marketing site | [Observed] |
| app.puzzle.io | Product; /signup and /login redirect to the auth host | [Observed] |
| auth.puzzle.io | Sign-up and login (universal-login pattern); Google, Rippling SSO, passkey on login | [Observed], first screens only |
| help.puzzle.io | Help centre | [Documented] |
| demo.puzzle.io | Sandbox | [Observed] as a link; not entered |
| puzzle.cal.com | Demo booking | [Observed] |
| start-chat.com → Slack | "Chat with an expert" | [Observed]; redirected into Slack |

Inside the app, each company is a separate account linked by a shared user; four access levels exist (Owner, Full, Partial, Limited) ([User Permissions](http://help.puzzle.io/en/articles/12601797-user-permissions)) [Documented].

### 14.9 Key destinations

Pricing, sign-up, demo booking, /see-puzzle, /quickbooks, /services, /integrations and the help centre carry most conversion and evaluation intent [Inferred from link frequency; no analytics].

### 14.10 Content organisation analysis and IA usability issues

| ID | Issue | Evidence | Principle |
|---|---|---|---|
| IA-1 | Header and footer disagree: Security is under Resources in one and Company in the other; support links are Resources in one and Support in the other; Invoicing is footer-only | Link sets compared | Consistency and standards |
| IA-2 | "Partner" means four things: partner accounting firms (/accounting-partners), a directory of investors, accelerators and firms (/partners), referral perks (/partner-rewards), and a legacy programme form (/partner) | URLs and titles | Match between system and real world |
| IA-3 | The "Partners" footer link opens a page titled and headed as integrations | Title and H1 | Information scent |
| IA-4 | About 29 pages are unreachable from header or footer, including the main accounting-firm page and both Xero and Digits comparison pages | Sitemap vs link sets; in-body links only sampled | Findability |
| IA-5 | Duplicate pages for one intent: two demo pages, two partner forms, two API pages, two proof pages, two careers destinations | URLs | Consistency; error prevention |
| IA-6 | No visible site search; /search is orphaned | Markup | User control; flexibility |
| IA-7 | /partners has no filter, search or pagination for 100+ cards | Markup | Recognition over recall; efficiency |
| IA-8 | Flat, inconsistent URLs: /solutions/startup vs /small-business; /customer-stories vs /case-studies/*; FAQs under /legal/ | URLs | Consistency |
| IA-9 | Mobile menu order and Resources contents differ from desktop | Menus compared | Consistency |
| IA-10 | Hidden header entries point to `#` ("Puzzle for Firms", "Puzzle for Accountants") | Markup; not rendered at 1440 px | Housekeeping; possible accessibility-tree exposure not confirmed |
| IA-11 | Two category vocabularies for integrations (index vs detail pages); two blog templates | Markup | Consistency |

## 15. Existing sitemap

Only pages observed in the header, footer, page bodies or sitemap.xml are shown. Dashed links mark pages that are in the sitemap but were not linked from the visible header or footer.

```mermaid
flowchart LR
  HOME(["puzzle.io home"])
  HOME --> PRODUCT["Product"]
  HOME --> AUD["Audiences"]
  HOME --> COMPARE["Comparison pages"]
  HOME --> CONVERT["Pricing and conversion"]
  HOME --> PROOF["Proof"]
  HOME --> RES["Resources"]
  HOME --> COMPANY["Company and legal"]
  HOME --> UTIL["Utility"]

  PRODUCT --> P1["/services"]
  PRODUCT --> P2["/ai-suite"]
  PRODUCT --> P3["/api-mcp"]
  PRODUCT --> P4["/integrations"]
  P4 --> P4a["/integrations/* - 14 pages"]
  PRODUCT --> P5["/accrual-automation"]
  PRODUCT --> P6["/revenue-recognition"]
  PRODUCT --> P7["/accuracy-ai"]
  PRODUCT --> P8["/invoicing - footer only"]
  PRODUCT -.-> P9["/ai-close - orphan"]
  PRODUCT -.-> P10["/api - orphan"]

  AUD --> A1["/solutions/startup"]
  AUD --> A2["/small-business"]
  AUD --> A3["/accounting-partners"]
  AUD -.-> A4["/for-accounting-firms - body link only"]
  AUD -.-> A5["/solutions/formation - orphan"]
  AUD -.-> A6["/scale-up - orphan"]
  AUD -.-> A7["/partner - orphan"]

  COMPARE --> C1["/quickbooks"]
  COMPARE --> C2["/quickbooks-migration"]
  COMPARE --> C3["/pilot-alternative"]
  COMPARE --> C4["/bench-alternative"]
  COMPARE --> C5["/kruze-alternative"]
  COMPARE -.-> C6["/xero-alternative - orphan"]
  COMPARE -.-> C7["/digits-alternative - orphan"]
  COMPARE -.-> C8["3 MCP and assistant SEO pages - orphans"]

  CONVERT --> V1["/pricing - 3 tabs"]
  CONVERT --> V2["/see-puzzle"]
  V2 --> V2a["/demo-library - noindex"]
  CONVERT -.-> V3["/book-a-demo - orphan"]
  CONVERT -.-> V4["/offer-50 - orphan"]

  PROOF --> R1["/customer-stories"]
  R1 --> R1a["/case-studies/* - 21 pages"]
  PROOF -.-> R2["/testimonials - orphan"]

  RES --> S1["/blog"]
  S1 --> S1a["/blog/* - 257 posts"]
  S1 -.-> S1b["/category/* - 12 pages"]
  S1 -.-> S1c["/author/* - 16 pages"]
  RES --> S2["/partners"]
  S2 --> S2a["/partners/* - 119 pages"]
  RES --> S3["/partner-rewards"]
  RES --> S4["/time-savings-calculator"]
  RES -.-> S5["Guides, quizzes, playbooks - orphans"]

  COMPANY --> M1["/about"]
  COMPANY --> M2["/security"]
  COMPANY --> M3["/legal/terms-of-service"]
  COMPANY --> M4["/legal/privacy"]
  COMPANY --> M5["/legal/ac-terms-of-service"]
  COMPANY --> M6["/legal/faq"]

  UTIL -.-> U1["/search - orphan"]
  UTIL -.-> U2["/sitemap-html - orphan"]
  UTIL --> U3["404 page"]
```

External destinations reached from the header: auth.puzzle.io (sign-up, login), puzzle.cal.com (demo), start-chat.com (chat), help.puzzle.io (help centre).

## 16. Proposed information architecture

This is a proposal [Hypothesis], to be validated with a tree test and card sort (section 7.2). It reorganises existing pages; it does not assume new product features.

```mermaid
flowchart LR
  H(["puzzle.io home"])
  H --> N1["Product"]
  H --> N2["Services"]
  H --> N3["Who it is for"]
  H --> N4["Pricing"]
  H --> N5["Switch to Puzzle"]
  H --> N6["Resources"]
  H --> N7["Company"]
  H --> N8["Search"]

  N1 --> N1a["Platform overview"]
  N1 --> N1b["AI Suite"]
  N1 --> N1c["Accrual and revenue recognition"]
  N1 --> N1d["Invoicing"]
  N1 --> N1e["Integrations"]
  N1 --> N1f["API and MCP"]
  N1 --> N1g["Accuracy AI"]

  N2 --> N2a["Expert Reviewed"]
  N2 --> N2b["Full Service"]
  N2 --> N2c["Add-ons"]
  N2 --> N2d["Find an accounting firm - directory with filters"]

  N3 --> N3a["Startups"]
  N3 --> N3b["Small businesses"]
  N3 --> N3c["Accountants and bookkeepers"]
  N3c --> N3d["Deliver services with Puzzle - firm programme"]

  N4 --> N4a["Software plans - default"]
  N4 --> N4b["Software plus services"]
  N4 --> N4c["Add-ons"]
  N4 --> N4d["Compare plans table"]

  N5 --> N5a["From QuickBooks - comparison and migration"]
  N5 --> N5b["From Xero"]
  N5 --> N5c["From Pilot, Bench or Kruze"]
  N5 --> N5d["Compared with Digits"]

  N6 --> N6a["Help center"]
  N6 --> N6b["Blog"]
  N6 --> N6c["Customer stories"]
  N6 --> N6d["Guides and tools"]
  N6 --> N6e["Perks and referrals"]
  N6 --> N6f["See Puzzle - sandbox, videos, demo"]

  N7 --> N7a["About"]
  N7 --> N7b["Security and trust"]
  N7 --> N7c["Careers"]
  N7 --> N7d["FAQs"]
  N7 --> N7e["Legal"]
```

### 16.1 Existing vs proposed

| Area | Existing | Proposed | Reason | Addresses |
|---|---|---|---|---|
| Services | Inside Product dropdown; also "Find accounting services" under Resources pointing to a pricing tab | Top-level "Services" with the two tiers, add-ons and the firm directory | Services are half the offer and currently split across three menus | IA-1, PP-05 |
| Audiences | "Companies" with two items; firms page unlinked | "Who it is for" with three audiences, including accountants | Invited accountants have no visible entry point | IA-4, PP-05 |
| Partner label family | Four meanings of "partner" | "Find an accounting firm", "Deliver services with Puzzle", "Perks and referrals", "Integrations" | One label per concept | IA-2, IA-3 |
| Pricing | Opens on services tab; no comparison table | Opens on software plans unless a tab parameter says otherwise; adds a comparison table | Matches the header label and self-serve intent | PP-04, PP-02 |
| Comparison pages | One header link, three footer links, two orphans | "Switch to Puzzle" hub listing all | Existing pages become findable; migration and comparison sit together | IA-4, PP-01 |
| Search | No visible search; orphan /search | Header search covering pages, blog and help | 509 URLs with no global findability | IA-6, PP-06 |
| Partners directory | 100+ cards, no filter | Filter by type (firm, investor, accelerator), search, pagination | Recognition over recall | IA-7, PP-06 |
| Security | Resources in header, Company in footer | Company in both, renamed "Security and trust" | Consistency; room for certification and portability content | IA-1, PP-21 |
| FAQs | /legal/faq, footer only | Under Company, outside /legal/ | Label and location match content | IA-8 |
| Header and footer | Different groupings | Same groups in both; footer adds legal | Consistency | IA-1 |
| Duplicates and orphans | About 29 orphans; duplicate demo, partner, API and proof pages | Redirect legacy duplicates; link or noindex campaign pages on purpose | One page per intent | IA-5 |
| Mobile menu | Different order and contents | Same order and items as desktop | Consistency | IA-9 |
| URLs | Mixed patterns | Keep URLs, add redirects only where pages merge | Avoid SEO loss; a full URL scheme change is not justified by evidence | IA-8 |

## 17. User flow diagrams

Flows F1 to F5 and the 404 part of F9 were observed on public pages. **Flows F6, F7, F8, F10 and the bank-connection part of F9 happen inside the logged-in app and are reconstructed from help documentation read through a summariser; they were not observed.** Sign-up was observed only at its first screen.

### F1. First-time visitor [Observed]

```mermaid
flowchart TD
  A(["Visitor arrives on home page"]) --> B["Cookie bar: OK or Opt out"]
  B --> C["Reads hero and stat cards"]
  C --> D{"What does the visitor want?"}
  D -->|"Try it"| E["Finds Try for free in header only"]
  D -->|"Talk to someone"| F["Book a demo or Chat with an expert"]
  D -->|"Look first"| G["See Puzzle in action"]
  D -->|"Price"| H["Pricing in header"]
  E --> I(["auth.puzzle.io in new tab"])
  F --> J(["cal.com or Slack in new tab"])
  G --> K["Chooses demo, sandbox or videos"]
  H --> L(["Pricing page, services tab"])
  K --> M(["Sandbox or demo library"])
```

| Field | Detail |
|---|---|
| Entry point | Search, referral, partner perk page, announcement link |
| Actions | Dismiss cookie bar, scan hero, choose one of four paths |
| System responses | Sticky header; dropdowns open on click; new tabs for conversions |
| Decision points | Try, talk, look or price |
| Alternative paths | "How much help do you want?" cards (all go to plain /pricing) |
| Error states | Mistyped URL leads to the 404 page (F9) |
| Exit points | Three external hosts; back button after new-tab confusion |
| Success state | Visitor reaches the path that matches intent |
| Friction | Eight actionable prompts in the first screen; "Try for free" not in the hero; no new-tab indicator |
| Simplifications | One primary and one secondary CTA in the hero by intent; add "Try for free" (R-05) |

### F2. Sign-up and registration [Observed to first screen only]

```mermaid
flowchart TD
  A(["Clicks Try for free"]) --> B["New tab: app.puzzle.io/signup redirects to auth.puzzle.io"]
  B --> C["Screen: Get started with Puzzle"]
  C --> D{"Sign-up method"}
  D -->|"Email"| E["Enters email; first and last name optional"]
  D -->|"Google"| F["Sign up with Google"]
  D -->|"Rippling SSO"| G["Sign up with Rippling"]
  E --> H["Clicks Get started with Puzzle"]
  F --> I["Later steps not observed"]
  G --> I
  H --> I
  I --> J(["Account created - not observed"])
  C --> K["Already have an account: Log in"]
  K --> L(["Login flow F3"])
```

| Field | Detail |
|---|---|
| Entry point | Header button, plan cards, audience-page CTAs with five different labels |
| Actions | Choose method; enter email |
| System responses | Dark-themed auth screen on a different host; legal links; empty page title |
| Decision points | Email or social sign-in |
| Alternative paths | Brex one-click setup from the Brex dashboard [Secondary] |
| Error states | Not observed (validation, existing account, verification) |
| Exit points | Closing the tab; "Log in" link |
| Success state | Account exists and onboarding begins; not observed |
| Friction | No trial length, price, plan or card statement on the screen; theme and host change; label varies by page |
| Simplifications | State trial terms beside the form; set a page title; one label everywhere (R-09, R-05) |

### F3. Login [Observed to first screen only]

```mermaid
flowchart TD
  A(["Clicks Sign in"]) --> B["New tab: app.puzzle.io/login redirects to auth.puzzle.io"]
  B --> C["Screen: Log in"]
  C --> D{"Method"}
  D -->|"Email"| E["Enters email, then continues - next step not observed"]
  D -->|"Passkey"| F["Continue with a passkey"]
  D -->|"Google or Rippling"| G["Social or SSO login"]
  C --> H["Cannot log in to your account"]
  H --> I["Password reset - not observed"]
  E --> J(["App - not observed"])
  F --> J
  G --> J
```

| Field | Detail |
|---|---|
| Entry point | Header text link; inside the mobile menu under "Already have an account?" |
| Actions | Enter identifier or choose passkey, Google or Rippling |
| System responses | Identifier-first screen; field label shows a placeholder-style "me@company.com" |
| Decision points | Method |
| Alternative paths | "Don't have an account? Sign up" |
| Error states | Reset link exists; a help article covers password and 2FA reset [Documented]; error copy not observed |
| Exit points | Tab close |
| Success state | Lands in the app; not observed |
| Friction | "Sign in" on the site, "Log in" on the auth screen; on mobile the link is two taps deep |
| Simplifications | One term; keep Sign in visible in the mobile bar or first in the menu (R-05) |

### F4. Book a demo [Observed; form viewed, not submitted]

```mermaid
flowchart TD
  A(["Clicks Book a demo"]) --> B["New tab: puzzle.cal.com, dark theme"]
  B --> C["Picks date and time"]
  C --> D["Form: 9 required inputs"]
  D --> E{"All required fields complete?"}
  E -->|"No"| F["Validation - not observed"]
  F --> D
  E -->|"Yes"| G["Clicks Confirm"]
  G --> H(["Booking confirmed - not observed"])
  B --> I["Prompt: Connect now"]
  I --> J(["Instant connection - not tested"])
```

| Field | Detail |
|---|---|
| Entry point | Header, hero, body bands, 11 identical add-on links on /pricing |
| Actions | Choose slot; enter first name, email, company, banks and cards, payroll provider, current accounting tool, company domain, phone, discussion topic |
| System responses | 30-minute Google Meet; timezone auto-detected |
| Decision points | Slot; whether to complete the form |
| Alternative paths | Unlinked /book-a-demo page with HubSpot embeds; firms page uses a different calendar |
| Error states | Not observed |
| Exit points | Form abandonment |
| Success state | Meeting booked |
| Friction | Nine required inputs including phone and domain; this is the visually primary CTA but the highest-effort path |
| Simplifications | Ask name, email and company; collect the rest in a follow-up or on the call (R-06) |

### F5. Pricing and plan selection [Observed; slider and toggle not operated]

```mermaid
flowchart TD
  A(["Clicks Pricing"]) --> B["Page opens on tab: We do it for you"]
  B --> C{"Wants software only?"}
  C -->|"Yes"| D["Clicks tab: Do it yourself"]
  C -->|"No"| E["Chooses Core or Complete and sets expense slider"]
  D --> F["Compares four plan cards; no comparison table"]
  F --> G{"Monthly or yearly?"}
  G --> H["Clicks Try for free on a card"]
  H --> I(["Sign-up flow F2"])
  E --> J["Reads one bundled price"]
  J --> K{"Next step"}
  K -->|"Talk to us"| L(["Slack-based chat"])
  K -->|"Book a demo"| M(["Demo flow F4"])
  B --> N["Tab: Add-ons"]
  N --> O["Every card: Book a demo"]
  O --> M
```

| Field | Detail |
|---|---|
| Entry point | Header link; home selector cards; product-page links with tab parameters |
| Actions | Switch tab; read cards; toggle billing; move slider |
| System responses | Slider above $10K forces Complete and stays there; one "software + service" price |
| Decision points | Software or services; plan; billing period |
| Alternative paths | "Not sure which side you're on?" block with demo and chat |
| Error states | None observed |
| Exit points | Sign-up, demo, chat |
| Success state | Visitor knows the plan and price and starts |
| Friction | Default tab hides software plans; $99 elsewhere vs $171 here; no limits stated for lower plans; AI credits unexplained; services cannot be bought online |
| Simplifications | Default to software; show breakdown; comparison table; credits explainer (R-01, R-02, R-08) |

### F6. Onboarding to first books [Reconstructed from help documentation, not observed]

```mermaid
flowchart TD
  A(["New account"]) --> B["Step 1: connect bank, cards, payroll, Stripe"]
  B --> C{"Direct integration or Plaid?"}
  C -->|"Direct"| D["Authorise integration"]
  C -->|"Plaid"| E["Bank login and 2FA"]
  D --> F["First sync - duration not documented"]
  E --> F
  F --> G{"Dashboard empty?"}
  G -->|"Yes"| H["Check connections, ingestion start date, required integration"]
  H --> B
  G -->|"No"| I["Step 2: reconcile bank accounts"]
  I --> J["Step 3: categorise transactions"]
  J --> K["Step 4: view statements in Reports"]
  K --> L{"Optional next step"}
  L --> M["Invite teammate or bookkeeper"]
  L --> N["Book free onboarding call"]
  L --> O["Add Expert Reviewed or Full Service"]
  K --> P(["First usable books"])
```

| Field | Detail |
|---|---|
| Entry point | End of sign-up; Brex one-click setup |
| Actions | Connect, reconcile, categorise, read statements |
| System responses | Dashboard tiles fill after first sync without categorising; opening balance confirmed separately |
| Decision points | Connection type; optional services |
| Alternative paths | CSV import; onboarding call |
| Error states | Empty dashboard; limited bank history via Plaid |
| Exit points | Abandonment during connection |
| Success state | Statements visible; "about 15 minutes" is the vendor's figure ([Quick Start Guide](http://help.puzzle.io/en/articles/7179694-quick-start-guide)) |
| Friction | Reconcile is listed before categorise, which is unusual for founders [Inferred]; sync time unstated; no documented first-run checklist |
| Simplifications | Show sync progress and a "what is still missing" list; defer reconciliation for founders (R-15, R-12) |

### F7. Main task: categorise, reconcile, close [Reconstructed from help documentation, not observed]

```mermaid
flowchart TD
  A(["Month-end"]) --> B["Transactions opens on To confirm"]
  B --> C{"Suggestion correct?"}
  C -->|"Yes"| D["Confirm - transaction locks"]
  C -->|"No"| E["Pick category, split, or create rule in drawer"]
  E --> D
  D --> F{"Already confirmed but wrong?"}
  F -->|"Yes"| G["Unconfirm, then edit"]
  G --> D
  F -->|"No"| H["Reconciliation: pick account, months in order"]
  H --> I["Enter ending balance; tick transactions"]
  I --> J{"Difference is 0.00?"}
  J -->|"No"| K["Add missing transaction or fix; or run AI reconcile task"]
  K --> I
  J -->|"Yes"| L["Complete"]
  L --> M["Monthly Checklist or AI Close tasks"]
  M --> N["Review P and L and balance sheet"]
  N --> O["Set locked period - Advanced view"]
  O --> P(["Month closed"])
```

| Field | Detail |
|---|---|
| Entry point | Dashboard close workflow, Close Checklist, AI Suite > Close, reminder email |
| Actions | Confirm or correct; batch categorise; reconcile; run tasks; lock |
| System responses | "Categorized By" labels; live Difference; Complete enabled at $0.00; padlock icon when locked |
| Decision points | Accept or correct; manual or AI task; lock |
| Alternative paths | Batch bar; CSV import; MCP write tools |
| Error states | Possible duplicates; unmatched card payments; reconciliation cannot complete; "Couldn't load this rule" (article exists, not read) |
| Exit points | Leaving with unconfirmed items; categorised data already shows in reports |
| Success state | Period locked |
| Friction | Unconfirm before any edit; three close surfaces; lock is Advanced-view only; no documented reason shown for a suggestion |
| Simplifications | One Close hub; inline "why" and one-step correction with "remember this" (R-12, R-11) |

### F8. Migration from QuickBooks [Reconstructed from help documentation, not observed]

```mermaid
flowchart TD
  A(["Decides to migrate"]) --> B["Books migration call - paid add-on, 149 dollars per system"]
  B --> C{"QuickBooks Online?"}
  C -->|"Yes"| D["Connect QuickBooks read-only on Integrations page"]
  C -->|"No"| E["Send chart of accounts, balance sheet, P and L, general ledger as files"]
  D --> F["Puzzle proposes account mapping"]
  E --> F
  F --> G{"Approve mapping?"}
  G -->|"No"| H["Request changes"]
  H --> F
  G -->|"Yes"| I["Puzzle posts history as monthly summary entries"]
  I --> J["Customer reviews migrated books"]
  J --> K{"Balances match?"}
  K -->|"No"| L["Contact migration team"]
  L --> I
  K -->|"Yes"| M(["Close going forward in Puzzle"])
```

| Field | Detail |
|---|---|
| Entry point | /quickbooks-migration, /pricing add-ons, sales call |
| Actions | Book, connect or upload, approve mapping, review |
| System responses | Human-run service; history tied to trial-balance ending balances |
| Decision points | Source system; mapping approval |
| Alternative paths | Fee waived with catch-up bookkeeping or Full Service; Core lists "self-guided QuickBooks migration" |
| Error states | Mismatched balances; multi-currency not converted |
| Exit points | Abandonment on learning the scope |
| Success state | Books live in Puzzle; "3–5 business days" in the guide and "5–7" in the FAQ |
| Friction | Price stated three ways across the site; individual transactions, invoices, bills and vendor data are not migrated; two timelines |
| Simplifications | One migration page with price, scope table and timeline; status tracker (R-10) |

### F9. Error handling and recovery

**Bank connection broken [Reconstructed from help documentation, not observed]; 404 page [Observed].**

```mermaid
flowchart TD
  A(["Bank feed stops"]) --> B["Integrations page shows Disconnected or Login required"]
  B --> C["Reconnect via Plaid and complete 2FA"]
  C --> D{"Reconnected?"}
  D -->|"Yes"| E["Sync all"]
  E --> F(["Transactions resume; no duplicates"])
  D -->|"No: Invalid user ID"| G["Wait and retry; do not remove the account"]
  D -->|"No: login loop"| H["Clear cache or use private window"]
  G --> C
  H --> C
  D -->|"Still failing"| I(["Contact support in chat"])

  N(["Visitor opens a missing URL"]) --> O["404 page with header, footer and one Home button"]
  O --> P{"Clicks Home"}
  P -->|"Button link is dead"| Q["Nothing happens"]
  Q --> R["Uses header logo or navigation instead"]
  R --> S(["Back on a valid page"])
```

| Field | Detail |
|---|---|
| Entry point | Password change, token expiry after about a year, bank-side outage; mistyped or stale URL |
| Actions | Reconnect; Sync all; or use the header from the 404 page |
| System responses | Status labels and last sync time; "Sync all" refreshes only balances for Plaid banks, which cannot be force-refreshed |
| Decision points | Which error; retry or support |
| Alternative paths | Manual statement import; Reset and Remove (irreversible, "Not recommended") |
| Error states | Duplicates if an account is connected twice or a manual account overlaps |
| Exit points | Support chat |
| Success state | Feed restored; visitor back on a valid page |
| Friction | Recovery leans on support; destructive options sit near safe ones; 404 has no working recovery link, search or suggestions |
| Simplifications | Proactive reconnect prompt with guided steps; fix the Home link and add search and popular links (R-15, R-03) |

### F10. Inviting an accountant [Reconstructed from help documentation, not observed]

```mermaid
flowchart TD
  A(["Owner wants to add an accountant"]) --> B{"Individual or accounting firm?"}
  B -->|"Individual"| C["Settings > Company > Users > Add user"]
  C --> D["Enter email; optionally require two-factor; choose access level"]
  D --> E["Invite email sent"]
  B -->|"Firm"| F["Settings > Company > Accounting Firms > Invite Accounting Firm"]
  F --> G{"Firm registered with Puzzle?"}
  G -->|"No"| H["Firm must register first"]
  H --> F
  G -->|"Yes"| I["Enter firm admin email; Send Invite"]
  I --> J["Status: Pending"]
  J --> K{"Accepted?"}
  K -->|"Yes"| L["Status: Active"]
  K -->|"Revoked"| M["Status: Inactive"]
  E --> N(["Accountant has access"])
  L --> N
```

| Field | Detail |
|---|---|
| Entry point | Quick Start optional step; Settings |
| Actions | Choose route, enter email, set level |
| System responses | Pending, Active, Inactive states; accountants default to Advanced view |
| Decision points | Individual or firm; access level (Full, Partial, Limited) |
| Alternative paths | Bookkeeper directory; Expert Reviewed or Full Service |
| Error states | Firm not registered; seat limit on Starter (1 seat) and Core (5) |
| Exit points | Invite never accepted |
| Success state | Accountant active with the right access |
| Friction | Two routes for a similar intent; Starter's single seat blocks inviting anyone; firm route depends on a programme affected by the Accrual deal |
| Simplifications | One "Invite your accountant" entry that branches after the email is entered; a free accountant seat on every plan is a pricing decision to test, not a usability fix (R-12) |

## 18. Affinity mapping

The observations below are individual pieces of evidence from public-site inspection, help documentation, review mining and secondary sources. **None is an interview or usability-test finding.** Source types follow section 5.4; "snippet" means the source page could not be opened and only a search snippet was seen.

### 18.1 Observations

| ID | Observation | Source type |
|---|---|---|
| O-01 | /pricing opens on the "We do it for you" services tab; software plans need a tab click | Observed |
| O-02 | "Try for free" is absent from the hero of the home page, /ai-suite, /services and /quickbooks-migration | Observed |
| O-03 | "Book a demo" is first and darkest on almost every page; the booking form has nine required inputs | Observed |
| O-04 | The sign-up first screen has one required field plus Google and Rippling sign-in | Observed |
| O-05 | All four "How much help do you want?" cards link to plain /pricing, including "I mostly want to do it myself" | Observed |
| O-06 | Services and add-ons cannot be bought online; 11 add-on cards carry the same "Book a demo" link | Observed |
| O-07 | The same service is "$99/mo per entity, platform cost not included" on home and /services and "$171" on /pricing | Observed |
| O-08 | Migration is "free" on /solutions/startup and /small-business and "$149 per system" on four other pages | Observed |
| O-09 | Trial is "14-day" on the home page; no length on plan cards or the sign-up screen; the pricing FAQ article gives none | Observed, Documented |
| O-10 | "AI credits" are not explained on /pricing; per-action cost and zero-credit behaviour are undocumented | Observed, Documented |
| O-11 | "10,000+ companies" on most pages; "7,000+ companies and firms" on /for-accounting-firms and in press | Observed, Secondary |
| O-12 | Auto-categorisation is stated as 85–90%, "up to 98%", "about 90–95%" and "99%" in different places | Observed, Documented |
| O-13 | No plan comparison table; transaction and integration limits for lower plans are not stated | Observed |
| O-14 | "Partner" labels four different things | Observed |
| O-15 | Header and footer group the same links differently; Invoicing is footer-only | Observed |
| O-16 | About 29 pages are unlinked from header and footer; several intents have duplicate pages | Observed |
| O-17 | No visible site search; /partners lists 100+ cards with no filter | Observed |
| O-18 | One destination carries many labels (five for sign-up, three for chat, three for /see-puzzle; "Sign in" vs "Log in") | Observed |
| O-19 | The 404 page's only recovery button points to `#`; two other links do the same | Observed |
| O-20 | Sign-up, login, demo and chat each open a different host in a new tab, with a dark theme and no new-tab indicator | Observed |
| O-21 | "Chat with an expert" redirected into a Slack workspace | Observed |
| O-22 | Dropdown toggles, tab links and the menu button have `outline: 0` on focus | Observed |
| O-23 | No skip link; no `main` landmark on home; the H1 is a 12.6 px eyebrow on home and /ai-suite | Observed |
| O-24 | Footer column headings measure 2.67:1 contrast | Observed |
| O-25 | Most images have empty alt text (not classified); autoplay videos have no pause control; "Guarantee terms" is a non-focusable tooltip | Observed |
| O-26 | Hamburger is 32 x 32 px; announcement close icon is 12 x 14 px | Observed |
| O-27 | About 20 third-party services and 116 requests on home; three copies of the navigation in the DOM | Observed |
| O-28 | Cookie bar uses implied-consent wording and emphasises "OK"; a floating widget overlaps the mobile menu's demo button | Observed |
| O-29 | AI output carries provenance labels, not a confidence score; Confirm locks; Unconfirm is needed to edit | Documented |
| O-30 | A user said AI errors were "difficult/impossible to fix" | Secondary (second-hand, undated) |
| O-31 | A CPA reviewer said suggestions are often unexplained and approving wrong ones teaches bad habits | Secondary |
| O-32 | Accuracy Review reportedly re-shows the same items | Secondary (snippet, unverified) |
| O-33 | At least 12 Product Hunt reviewers praised burn, runway and MRR visibility, mostly in 2023 | Secondary |
| O-34 | Two June 2026 G2 reviews: "learning curve when coming from QBO"; "Some Reporting Features Are Buggy" | Secondary (snippet) |
| O-35 | The same object sits at different paths in Simple and Advanced view | Documented |
| O-36 | Three close surfaces exist: Dashboard close workflow, Close Checklist, AI Suite > Close | Documented |
| O-37 | Quick Start lists reconciliation before categorisation | Documented |
| O-38 | Migration is paid and human-run, brings monthly summary entries only, and is quoted at 3–5 and 5–7 business days | Documented |
| O-39 | Plaid banks cannot be force-refreshed; Reset and Remove are irreversible; many fixes end in "contact support" | Documented |
| O-40 | Many recent troubleshooting articles cover linked transactions, duplicates, Ramp bills and unmatched card payments | Documented |
| O-41 | Support is praised by founders; one bookkeeper reported a missed onboarding call | Secondary (complaint second-hand) |
| O-42 | Digits: one click to a one-field sign-up, stated 30-day trial | Observed (competitor) |
| O-43 | Mercury Books at $35/month after 2026, Pilot Essentials at $99, QuickBooks Free at $0 | Observed, Secondary |
| O-44 | "Banks and investors are used to QuickBooks"; Bench suspended operations in December 2024 | Secondary |
| O-45 | G2 3 reviews, Capterra 0, Product Hunt 33 mostly from 2023 | Secondary |
| O-46 | Puzzle's security page did not state SOC 2 status in the pages read; Digits and Zeni state SOC 2 Type II | Documented, Observed (competitor) |
| O-47 | 89% of 350 US business owners want transparency about AI use in their accounting | Secondary |
| O-48 | US and USD only; no inventory, bill payment, budgets or native consolidation | Documented |

### 18.2 Clusters, labels and themes

| Theme | Cluster | Label | Observations | Insight |
|---|---|---|---|---|
| T1 Getting in | A | Sales-first routing | O-01, O-02, O-03, O-04, O-05, O-06 | I-01 |
| T1 Getting in | B | Numbers that disagree | O-07, O-08, O-09, O-10, O-11, O-12, O-13 | I-02 |
| T1 Getting in | D | Dead ends and handoffs | O-19, O-20, O-21 | I-04 |
| T2 Finding the way | C | Unstable wayfinding | O-14, O-15, O-16, O-17, O-18 | I-03 |
| T2 Finding the way | E | Access barriers | O-22, O-23, O-24, O-25, O-26 | I-05 |
| T2 Finding the way | L | Site hygiene | O-27, O-28 | I-12 |
| T3 Trusting the books | F | Explain and correct the AI | O-29, O-30, O-31, O-32, O-47 | I-06 |
| T3 Trusting the books | G | Visibility vs control | O-33, O-34, O-41 | I-07 |
| T3 Trusting the books | I | Overlapping product concepts | O-35, O-36, O-37, O-40 | I-09 |
| T3 Trusting the books | K | Recovery depends on support | O-39, O-40 | I-11 |
| T4 Switching and staying | H | Switching cost | O-34, O-38, O-44 | I-08 |
| T4 Switching and staying | J | Market pressure and proof | O-42, O-43, O-44, O-45, O-46, O-48 | I-10 |

## 19. Research insights

Each insight states its evidence strength. "Strong" means directly observed on public pages; "moderate" means documented by the vendor; "weak" means a thin or second-hand base that needs primary research.

| ID | Insight | Observations | Strength | User need | Design opportunity |
|---|---|---|---|---|---|
| I-01 | The site routes self-serve visitors toward sales even though the self-serve path is shorter | O-01 to O-06 | Strong | Start without a call when I am ready | Route by intent: software first for self-serve signals, services for "do it for me" |
| I-02 | Price, trial and proof numbers differ between pages, so a visitor cannot form one answer | O-07 to O-13 | Strong | One all-in number and clear trial terms | A single source for prices and claims; a breakdown view; a comparison table |
| I-03 | Labels and navigation do not form a stable model; "partner" is the clearest case | O-14 to O-18 | Strong | Know where things are and what a label will open | One label per concept; aligned header and footer; search |
| I-04 | Edge paths end badly: a dead 404 button, dead links, and unannounced jumps to other hosts | O-19 to O-21 | Strong | Recover and keep my place | Working recovery, search on 404, visible new-tab cues, on-site chat fallback |
| I-05 | Keyboard and assistive-technology users meet concrete barriers on the public site | O-22 to O-26 | Strong for the site; unknown for the app | See focus, skip navigation, hear a sensible structure | Restore focus styles, landmarks and headings; publish an accessibility statement |
| I-06 | Trust in AI bookkeeping rests on explaining and correcting, and that is where the reported friction sits | O-29 to O-32, O-47 | Weak to moderate | Know why, say no, and have it remembered | Reason and source on each suggestion; one-step correction that teaches a rule |
| I-07 | Founders judge on visibility; migrating owners and accountants judge on control | O-33, O-34, O-41 | Weak | Founders: readable numbers. Others: parity and control | Role-appropriate defaults without moving objects between views |
| I-08 | Migration from QuickBooks is the riskiest journey: paid, human-run, summary-only, with two timelines and three price statements | O-34, O-38, O-44, O-08 | Moderate | Know before paying what will and will not move | One migration page with a scope table; status tracking |
| I-09 | The product's concept model overlaps: two views with different paths, three close surfaces, categorised vs confirmed | O-35, O-36, O-37, O-40 | Moderate (documentation only) | One place to close the month; one path per object | A single Close hub; stable paths; plain-language state names |
| I-10 | 2026 competitors lowered the bar on first step and price, while Puzzle's independent proof is thin | O-42 to O-46, O-48 | Moderate | Evidence that the choice is safe | Trust centre with certification status, portability and independent reviews |
| I-11 | In-app recovery leans on support, with irreversible options nearby | O-39, O-40 | Moderate (documentation only) | Fix a broken feed myself, safely | Guided reconnect; guard rails on destructive actions |
| I-12 | Tracking load and consent wording add weight and risk for little visitor benefit | O-27, O-28 | Strong for presence; performance not measured | A fast page and a fair choice | Tag audit; equal-weight consent buttons; one responsive navigation |

## 20. User pain point analysis

Severity scale: Critical (blocks the task), High (likely abandonment or serious error), Medium (delay or doubt), Low (minor irritation). **Frequency is "unknown" for every item because no analytics, support data or user research was available.** Personas: MO = Maya Okafor, DR = Daniel Reyes, PR = Priya Raman. In-app items are reconstructed from documentation and secondary reports.

### 20.1 Functional

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-01 | History migration is paid, human-run and brings only monthly summary entries; individual transactions, invoices, bills and vendors do not move | DR | Migration service [Documented] | 5 | Service design; ledger model differences | Expectation gap after purchase; reliance on the old system for detail | Unknown | High | R-10 |
| PP-02 | AI credits are metered (25 lifetime on Starter and Core) and not explained on the pricing page | MO, DR | /pricing; in-app AI Suite | 3, 7 | Usage-based monetisation added without explanatory content | Cannot predict cost or what stops at zero | Unknown | Medium | R-08 |
| PP-03 | No inventory, bill payment, budgets, multi-currency or native consolidation | DR | Product scope [Documented] | 2, 6 | Product focus on US service and software companies | Poor fit discovered late if not stated early | Unknown | Medium (a scope limit, not a usability defect) | R-02 (fit statement), R-10 |

### 20.2 Navigation

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-04 | Pricing opens on the services tab | MO | /pricing [Observed] | 3 | Default tab set to "Tab 2" by design | Self-serve visitor sees $171 and "Talk to us" first; may conclude there is no cheap plan | Unknown | High | R-01 |
| PP-05 | Ambiguous "partner" labels, header and footer mismatch, unlinked firms page | PR, DR | Header, footer [Observed] | 1, 2 | Organic growth of pages; firm business in transition | Wrong clicks; accountants cannot find their page | Unknown | Medium | R-07 |
| PP-06 | No site search; partner directory has no filter | PR, DR | Site-wide; /partners [Observed] | 2 | Search page orphaned; CMS list limit | Reliance on browser find and scrolling | Unknown | Medium | R-07 |
| PP-24 | Objects at different paths in Simple and Advanced view; three close surfaces | PR, DR, MO | App [Documented, Inferred] | 6 | Persona-based progressive disclosure implemented as relocation | Help articles need a footnote per view; relearning for infrequent users | Unknown | Medium (needs validation) | R-12 |

### 20.3 Interaction

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-07 | Conversions open other hosts in new tabs without an indicator | MO, DR | Header and body CTAs [Observed] | 4 | Separate vendors for auth, booking and chat | Lost context; back button does not return | Unknown | Low | R-09 |
| PP-08 | Demo booking needs nine required inputs after choosing a slot | DR | cal.com form [Observed] | 4 | Form doubles as sales qualification | Effort before any value; abandonment risk | Unknown | Medium | R-06 |
| PP-09 | Dead `#` links: 404 "Home", "See more startup resources", "Back to Puzzle" | All | 404, /solutions/startup, /see-puzzle [Observed] | 1, 2 | Unfinished or broken interactions | No recovery from an error page except the header | Unknown | High on the 404 page, Low elsewhere | R-03 |

### 20.4 Visual

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-10 | Eight actionable prompts in the first desktop viewport; "Book a demo" twice; "Try for free" not in the hero | MO | Home first screen [Observed] | 1 | Each team's CTA added without a hierarchy | Choice overload; self-serve action is the least prominent | Unknown | Medium | R-05 |
| PP-11 | Footer column headings at 2.67:1 contrast | PR | Footer [Observed] | 2 | 40% alpha text token | Headings hard to read for low-vision users; below WCAG 1.4.3 | Unknown | Medium | R-04 |

### 20.5 Content

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-12 | Same offer priced two ways ($99 vs $171); migration "free" vs $149; trial "14-day" vs unstated; FAQ lists 4 add-ons, tab shows 11 | MO, DR | Home, /services, /pricing, audience pages [Observed] | 2, 3 | Pages updated at different times; bundle display without breakdown | Doubt about the real price; extra sales questions | Unknown | High | R-02 |
| PP-13 | Proof numbers disagree (10,000+ vs 7,000+; four auto-categorisation figures; "60+ tools" vs 14 integration pages) | All | Site-wide [Observed] | 2, 7 | No single source for claims | Credibility loss for careful readers | Unknown | Medium | R-14 |
| PP-14 | Many labels for one destination; "Sign in" vs "Log in" | PR, MO | CTAs site-wide; auth screens [Observed] | 3, 4 | No content standard | Uncertainty about whether two buttons differ | Unknown | Low | R-05 |

### 20.6 Accessibility

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-15 | No visible focus on header dropdown toggles, tab links and the mobile menu button | PR | Header, /pricing tabs [Observed in computed styles; tabs not tabbed through] | 2, 3 | `outline: 0` in framework CSS without a replacement | Keyboard users lose their place on the controls that drive navigation and pricing; fails WCAG 2.4.7 | Unknown | High | R-04 |
| PP-16 | No skip link; no `main` landmark on home; H1 is an eyebrow on home and /ai-suite; heading levels skipped on /about and /legal/faq | PR | Home and listed pages [Observed] | 1, 2 | Template structure | Screen-reader and keyboard users cannot bypass the header or rely on headings; WCAG 2.4.1, 1.3.1 | Unknown | Medium | R-04 |
| PP-17 | Empty alt on most images (not classified); autoplay video without a pause control; guarantee terms in a non-focusable tooltip; small touch targets | PR | Home, product pages [Observed] | 1, 2 | Decorative-by-default image handling; custom tooltip | Possible loss of informative content; guarantee terms unreachable by keyboard; WCAG 1.1.1, 2.2.2, 2.1.1, 2.5.8 | Unknown | Medium (alt needs classification before judging) | R-04 |

### 20.7 Technical

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-18 | About 20 third-party services, 116 requests, three navigation copies in the DOM | All | Home [Observed] | 1 | Marketing stack growth; Webflow responsive variants | Likely slower load and heavier accessibility tree; performance was not measured | Unknown | Low to Medium | R-16 |
| PP-19 | Bank feeds break (password change, token expiry); Plaid banks cannot be force-refreshed; history limited by bank | MO, DR, PR | Integrations [Documented] | 5, 6 | Third-party aggregator limits | Stale or missing data at close; support contact | Unknown | High when it occurs | R-15 |

### 20.8 Emotional

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-20 | Anxiety about whether AI entries are right and whether a wrong one can be fixed and remembered | MO, DR, PR | Transactions, Accuracy Review [Documented, Secondary] | 6 | Provenance labels without reasons; Unconfirm before edit; reported unexplained suggestions | Blind confirmation by founders; rejection by accountants | Unknown | High (weak evidence; validate) | R-11 |
| PP-21 | Fear of leaving the QuickBooks standard and of own-ledger lock-in | MO, DR | Evaluation and retention [Secondary] | 2, 7 | Ecosystem norms; Bench shutdown; company transition in September 2026 | Delayed or reversed adoption | Unknown | Medium | R-13 |

### 20.9 Conversion

| ID | What | Persona | Where | Journey stage | Why it happens | Impact | Frequency | Severity | Improvement |
|---|---|---|---|---|---|---|---|---|---|
| PP-22 | Services and add-ons end in a sales conversation; every add-on CTA is the same link | DR | /pricing services and add-ons tabs [Observed] | 3 | Services need eligibility checks | Ready buyers of the $171 bundle cannot start online | Unknown | Medium | R-17 |
| PP-23 | Sign-up screen states no trial length, price, plan or card requirement; empty page title; different theme | MO | auth.puzzle.io [Observed, first screen] | 4 | Hosted auth page with default content | Hesitation at the point of commitment | Unknown | Medium | R-09 |

## 21. Pain point prioritization

Impact is the analyst's estimate of harm to task completion or trust. Effort is a rough estimate of work for a typical web and product team; both need Puzzle's own data to confirm.

| | Low effort | High effort |
|---|---|---|
| **High impact** | **Quick wins:** PP-04 (pricing default), PP-12 (price and trial consistency), PP-09 (dead links, 404), PP-15 (focus), PP-16 (skip link, landmarks, headings), PP-23 (sign-up terms), PP-10 (hero CTA hierarchy), PP-08 (demo form) | **Major projects:** PP-20 (explain and correct AI), PP-01 (migration scope and tracking), PP-24 (close hub and stable paths), PP-05 and PP-06 (IA restructure and search), PP-19 (connection recovery), PP-21 (trust centre and portability) |
| **Low impact** | **Fill-ins:** PP-13 (claims), PP-14 (labels), PP-11 (footer contrast), PP-17 (alt, pause, tooltip, targets), PP-07 (new-tab cues), PP-02 (credits explainer) | **Reconsider or defer:** PP-18 (tracker reduction, cross-team), PP-22 (online purchase of services), PP-03 (feature scope; a strategy decision, not a UX fix) |

Reasoning:

- **Quick wins** are content or CSS changes on pages Puzzle controls, each backed by direct observation. PP-04 and PP-12 sit at the decision stage where both primary and secondary journeys dip to their lowest estimated score.
- **Major projects** touch the product or the whole site structure. Their evidence is weaker (documentation and thin reviews), so each should start with research before design.
- **Fill-ins** are cheap and worth batching with the quick wins, but none is likely to change an outcome alone.
- **Reconsider or defer** items either depend on other teams (tags), on a commercial decision (selling services online, product scope), or have uncertain benefit until measured.

## 22. Competitive landscape

All competitor facts were collected on 24 November 2026 from public pages and secondary sources. No competitor product was used. Vendor claims are marked as such.

### 22.1 Direct competitors: software

| | QuickBooks Online | Xero | Digits |
|---|---|---|---|
| Why relevant | The default Puzzle asks customers to leave; Puzzle's header carries a "QuickBooks Alternative" link | The other incumbent ledger; Puzzle has a comparison page for it | The closest AI-native ledger rival; each vendor publishes a page against the other |
| Background | Intuit (Nasdaq: INTU); "Trusted by 10 million businesses worldwide" (vendor claim) ([QuickBooks](https://quickbooks.intuit.com/)) | Xero Limited (ASX: XRO); about 4.9 million subscribers in FY26; site claims 5.1 million customers ([Motley Fool AU](https://www.fool.com.au/2026/05/14/xero-fy26-result-revenue-surges-31-but-profit-dips-due-to-melio-acquisition-costs/), [Xero](https://www.xero.com/us/)) | Founded 2018; about $97.5M raised; "7,000+ accountants and business owners" (vendor claim) ([Digits](https://digits.com/)) |
| Audience | Small to mid-market businesses and accountants | Self-employed, small and medium businesses, accountants | Solopreneurs to scaling businesses; accounting firms |
| Value proposition | "Business done right"; all-in-one platform with Intuit Intelligence | "Know your numbers. Control your cash flow." | "The first AI-native general ledger for business owners and accountants" |
| Business model | Subscriptions $0, $38, $85, $140, $340 per month list; add-ons for payroll and bookkeeping ([QuickBooks pricing](https://quickbooks.intuit.com/pricing/)) | $27, $59, $97 per month list; payroll via Gusto from $36 plus $6 per person ([Xero pricing](https://www.xero.com/us/pricing-plans/)) | $65, $100, $250 per month per business, not per seat; 30-day trial ([Digits pricing](https://digits.com/pricing)) |
| Features | Widest breadth: inventory, native payroll, bill pay, phone support, large app marketplace | Broad: invoicing, bill pay, inventory, projects, multi-currency on the top plan | Ledger, AI bookkeeping, bill pay, invoicing, multi-entity, API and MCP on every plan |
| Positioning | Scale and completeness, with AI agents added in 2025–2026 | Simplicity and ecosystem, with JAX AI | AI-native depth: Agentic Close, write-capable MCP |
| USPs | Scale; free tier; phone support; accountant familiarity | No per-user fees; free ACH bill pay; 1,000+ apps | All-plan inclusions; one-field sign-up; self-reported 97.8% categorisation accuracy |
| Strengths | G2 4.0 from about 3,900 reviews; ecosystem standard for banks and investors | G2 4.4 from about 1,700 reviews; WCAG statement; strong help centre | Lowest sign-up friction observed; no metered AI credits observed |
| Weaknesses | Seat caps; AI chat in beta; reviewer complaints about price rises and glitches ([Capterra](https://www.capterra.com/p/190778/QuickBooks-Online/reviews/)); **site UX largely unobserved (bot protection)** | Entry-plan caps (20 invoices, 5 bills); no phone support per reviewers; May 2026 outage outside the US ([1News](https://www.1news.co.nz/2026/05/12/xero-chief-apologises-after-days-of-disruptions-for-customers/)) | Entry price more than double Puzzle Starter; revenue recognition "coming next"; single-digit G2 reviews; no accessibility statement |

### 22.2 Direct competitors: services-led

| | Pilot | Kruze Consulting | Bench | Zeni |
|---|---|---|---|---|
| Why relevant | Closest services-led rival for startups; now sells an AI-only tier in Puzzle's price band | Premium CPA-firm benchmark for funded startups | Cautionary case of a proprietary-ledger service that collapsed; source of displaced customers | AI plus human bookkeeping for startups; competes with Puzzle's Full Service |
| Background | Founded 2017; about $160M raised; "3,500+" customers on home, "3,000+" on another page (vendor claims) ([Pilot](https://pilot.com/)) | Founder-led licensed CPA firm; "800+ VC-backed startups served" (vendor claim) ([Kruze](https://kruzeconsulting.com/)) | Suspended operations December 2024; acquired by Employer.com; site live in November 2026 ([TechCrunch](https://techcrunch.com/2024/12/30/bench-shuts-down-leaving-thousands-of-businesses-without-access-to-their-books)) | About $49M raised (sources conflict); "1,000+ companies" (vendor claim) ([Zeni](https://www.zeni.ai/)) |
| Audience | Startups and small businesses across 11 industries | Delaware C-Corps with at least $500K raised | Main-street small businesses | Startups, SaaS, professional services |
| Value proposition | "It's 50/50 people and software" | Diligence-ready books from startup specialists | "Bookkeeping done for you." | "AI Bookkeeping & AI Accounting, done for you." |
| Business model | Essentials $99; Core from $299 billed annually; onboarding fee of one month; tax and CFO add-ons ([Pilot pricing](https://pilot.com/pricing)) | $650–$850 and $850–$1,500 per month; undisclosed per-entity onboarding fee ([Kruze pricing](https://kruzeconsulting.com/pricing/)) | $199, $399, $649 per month; QuickBooks-based plans from $399 ([Bench](https://www.bench.co/)) | "Starting at" $549 and $799 per month; demo only ([Zeni pricing](https://www.zeni.ai/pricing)) |
| Ledger | QuickBooks Online | QuickBooks Online | Proprietary, or the client's QuickBooks | QuickBooks Online Plus required |
| Positioning | Largest startup accounting firm; AI Accountant | People-first CPA expertise; no in-house AI | Service with software built in; no AI claims on pages read | AI does the work, experts audit it |
| USPs | AI tier at $99; reports by the 10th or 6th business day | CPA licence; acquisition-outcome statistic (vendor analysis) | Public pricing; 90-second no-signup demo | Published error-rate claim; bundled CFO, tax, payroll |
| Strengths | G2 4.7 from about 140 reviews; data stays in QuickBooks | Trust signalling; site search | Clearest pricing; lightest first step among services | G2 4.5–4.7 from about 80 reviews |
| Weaknesses | Sales call required even for $99; Essentials is cash-basis only; stale $599 price on its own pages | 12 or more required form fields; highest price | Shutdown history; plan names differ between FAQ and home; recent Trustpilot complaints | No self-serve, trial or help centre; depends on QuickBooks; highest entry price |

### 22.3 Indirect competitors

| Alternative | Why relevant | What it offers | Strength vs Puzzle | Weakness vs Puzzle |
|---|---|---|---|---|
| Mercury Books | Launched 16 September 2026 as a native double-entry ledger; many Puzzle customers bank with Mercury | Cash or accrual, auto-categorisation, statements; free through 2026, then $35/month; needs a Mercury account ([Mercury blog](https://mercury.com/blog/introducing-mercury-books)) | No migration for Mercury-banked startups; lower price than Puzzle Core | Feature depth (revenue recognition, multi-entity, non-Mercury feeds) unknown; API and MCP announced, not shipped |
| Ramp | Accounting Agent (February 2026) codes, reviews and syncs to an external ledger | Agent on Ramp Plus; no native general ledger ([Ramp blog](https://ramp.com/blog/accounting-agent-launch)) | Automation where spend happens | Still needs a ledger; lists Puzzle as an integration |
| Brex | Accounting API (January 2026); owned by Capital One since 2026 | Rules and field mapping; no native ledger on the pricing page ([Brex pricing](https://www.brex.com/pricing)) | Embedded one-click Puzzle setup existed in 2025 | Chose Rillet and Campfire as API launch partners; alignment with Puzzle uncertain |
| Spreadsheets plus a freelance bookkeeper or fractional CFO | The default for very early companies | Bookkeeper retainers roughly $300–$1,500 per month; fractional CFO $3,000–$12,000 per month (ranges mostly from sellers) ([NerdWallet](https://www.nerdwallet.com/business/software/learn/bookkeeping-pricing), [Relay](https://relayfi.com/blog/how-much-to-charge-bookkeeping-services-2026/)) | Flexibility; personal trust; no contract [Inferred] | Books only as current as the last session; single-person dependency [Inferred] |
| General AI assistants with accounting connectors | Claude and ChatGPT connect to QuickBooks and Xero | "Claude for Small Business" includes a QuickBooks connector; Intuit and Xero ship plugins ([Anthropic](https://www.anthropic.com/news/claude-for-small-business), [Intuit blog](https://www.intuit.com/blog/news-social/quickbooks-expands-into-claude-and-chatgpt-with-new-sales-invoicing-payroll-and-lending-features/)) | Conversational reporting on the incumbent ledger without switching | Depend on an existing ledger; no accountability for correctness |

Puzzle also offers a hosted MCP server for Claude, ChatGPT and other clients, read-only by default with opt-in writes [Documented] ([MCP setup](http://help.puzzle.io/en/articles/15331316-how-to-setup-your-puzzle-mcp)). The assistants are therefore both a rival surface and a channel.

## 23. Competitor feature comparison matrix

Values: **Available**, **Partial**, **Unavailable**, **Unknown** (not verified from a primary page). Puzzle values are [Documented]; competitor values are from vendor pages unless noted. Cells that rest only on a rival's comparison page are marked "Unknown".

### 23.1 Software capabilities

| Feature | Puzzle | QuickBooks Online | Xero | Digits | Zeni |
|---|---|---|---|---|---|
| AI auto-categorisation | Available (all plans; 85–90% vendor claim) | Available (Simple Start and up) | Partial (auto-reconcile on Growing and up; $5 add-on on Early) | Available (all plans) | Available |
| AI assistant over the books | Available (metered credits) | Partial (beta) | Available (JAX; labelled beta on one page) | Available | Available |
| Automated close or reconciliation | Available (AI reconciliations on Complete; AI Close) | Partial | Partial | Available (press release scopes Agentic Close to firms) | Available (with expert review) |
| Accrual automation (prepaids, fixed assets) | Available | Unknown | Unknown | Available (Core and Pro) | Partial (service) |
| Revenue recognition | Available (Complete and up; Stripe-centric) | Unknown (primary page not read; reported as Advanced only) | Unknown | Unavailable ("coming next") | Partial (service) |
| Invoicing | Available | Available (2 per month on Free) | Available (20 on Early) | Available | Partial |
| Bill pay (money movement) | Partial (bills recorded; no payment execution documented) | Available | Available | Available | Available |
| Payroll | Partial (ingested from Gusto, Rippling, Deel; service add-on) | Available (add-on) | Available (embedded Gusto) | Partial (integration) | Partial (managed service) |
| Inventory | Unavailable | Available (Plus and up) | Available | Unknown | Unknown |
| Multi-currency | Unavailable (USD only) | Available (US plan tier not verified) | Available (Established only) | Unknown | Partial |
| Multi-entity | Partial (separate accounts; consolidation via Joiin) | Unknown | Unknown | Available | Available (one subscription per entity) |
| Startup metrics (burn, runway) | Available (Core and up) | Unknown | Unknown | Unknown | Available |
| Cash and accrual books | Available (every plan) | Unknown | Unknown | Available | Unknown |
| Accountant collaboration and roles | Available | Available | Available | Available | Partial |
| Bundled human bookkeeping | Available (Expert Reviewed, Full Service via partner firms) | Available (price not shown) | Partial (directory, setup help) | Partial (partner directory) | Available |
| Public API | Partial (access by email request) | Available | Available | Available | Unknown |
| MCP server for end users | Available (read default, write opt-in) | Partial (developer-run open-source server) | Partial (developer-run open-source server) | Available (read and write) | Available (read-only) |
| Mobile apps | Unknown (no official mention; third-party listings conflict) | Available on paid plans; Unavailable on Free | Available | Partial (iOS listed; Android not mentioned) | Unknown |
| Migration tooling | Partial (paid, human-run, summary history) | Unknown | Partial (free setup help) | Available (help articles, parallel close) | Partial (ledger stays in QuickBooks) |
| Tax filing | Partial (partner add-on; tax package in app) | Partial | Partial | Partial | Available (service) |
| Phone support | Unknown | Available (paid plans) | Unavailable (per reviewers) | Unknown | Partial |
| Free tier | Unavailable on the pricing page | Available | Unavailable | Unavailable | Unavailable |
| Stated free-trial length | Partial (14 days on home; not on pricing) | Available (30 days) | Partial ("one month free"; terms unclear) | Available (30 days) | Unavailable |

Sources: [Puzzle pricing](https://puzzle.io/pricing), [Summary of Puzzle by Page](http://help.puzzle.io/en/articles/6987040-summary-of-puzzle-by-page), [QuickBooks pricing](https://quickbooks.intuit.com/pricing/), [Xero pricing](https://www.xero.com/us/pricing-plans/), [Xero features](https://www.xero.com/us/accounting-software/all-features/), [Digits pricing](https://digits.com/pricing), [Digits llms.txt](https://digits.com/llms.txt), [Zeni](https://www.zeni.ai/), [Zeni FAQs](https://www.zeni.ai/faqs).

### 23.2 Service model

| Attribute | Puzzle | Pilot | Kruze | Bench | Zeni | Mercury Books |
|---|---|---|---|---|---|---|
| Own ledger | Available | Unavailable (QuickBooks) | Unavailable (QuickBooks) | Available (or QuickBooks) | Unavailable (QuickBooks) | Available |
| Customer dashboard | Available | Available | Unknown | Available | Available | Available |
| Accrual basis | Available | Partial (Core and up) | Available | Partial (QuickBooks plans, Complexity 2 and up) | Unknown | Available |
| Public pricing | Partial (software full; Full Service bands not shown without the slider) | Partial | Partial (ranges) | Available | Partial ("starting at") | Available |
| Self-serve sign-up | Available (software only) | Unavailable | Unavailable | Unavailable | Unavailable | Partial (needs a Mercury account; flow not observed) |
| Free trial | Available | Unavailable (none found) | Unavailable (none found) | Unavailable | Unavailable | Partial (free through 2026, then $35) |
| Tax service | Available (partner) | Available | Available | Available | Available | Unavailable (not offered) |
| CFO service | Available | Available | Available | Unavailable (not on pages read) | Available | Unavailable |
| Named AI product | Available | Available | Unavailable | Unavailable | Available | Available |
| Published turnaround | Unknown | Available (10th or 6th business day) | Unavailable | Unavailable | Partial (books "current every day", vendor claim) | Unknown |

## 24. Competitive UX audit

Only observable evidence is used. QuickBooks is omitted from a criterion when its pages could not be loaded. No keyboard, contrast or screen-reader testing was done on competitor sites, so Puzzle's audit is deeper than theirs; a defect found on Puzzle does not show that competitors lack it.

| Criterion | Who does better, and why | Puzzle |
|---|---|---|
| Ease of use (first step) | Digits: one click to a one-field form with Google sign-in. Xero: two clicks, five fields, plan summary beside the form | One click, one required field; no trial terms on the screen |
| Navigation and findability | Bench has the smallest menu (three groups); Kruze is the only site with header search; Xero Central has prominent help search | Six header items, no site search, label ambiguity |
| Visual hierarchy | Not comparable: competitor layouts were not captured visually. Xero and QuickBooks promo banners pushed the hero below about half the first viewport | Clear type roles; eight prompts in the first screen |
| Consistency | Digits shows flat prices that match across pages read. Pilot (stale $599), Bench (plan names) and Zeni (a tier that does not exist on the page) show inconsistencies | Several price, trial and claim inconsistencies |
| Interaction design | Xero's pricing toggle and comparison table; Digits' accordion feature groups | Tabs with deep links; slider logic that forces a plan change |
| Content clarity | Bench: prices on the home page and a plain statement of what it is. Kruze: a 20-row comparison table | No comparison table; bundle price without breakdown |
| Journey efficiency | Digits (self-serve), then Xero; all services-led rivals need a call | Self-serve software is efficient; services are sales-led |
| Accessibility | Xero publishes a WCAG 2.2 AA statement for its website ([Xero accessibility](https://www.xero.com/us/accessibility/)); Intuit states a WCAG 2.2 design aim; Digits has a skip link but no statement | No skip link; focus outline removed on key controls; no accessibility link in the footer set recorded |
| Responsiveness | No horizontal overflow at 375 px on Xero, Digits, Zeni, Pilot, Kruze and Bench; Zeni's and Bench's cookie notices cover much of the first screen | No overflow; small hamburger and close targets |
| Error handling (404) | Xero: branded 404 with two buttons and feature links | 404 with a single dead button |
| Feedback | Xero's sign-up shows the chosen plan and reassurance lines beside the form | Sign-up gives no plan or trial feedback |
| Trust and credibility | Kruze (licence number, quantified outcomes), Digits and Zeni (SOC 2 Type II stated), QuickBooks (review badge with volume) | Guarantee, case studies and a security page; conflicting customer counts; thin independent reviews; comparison pages with at least two outdated claims about rivals (Xero's top price; Digits Pro "requires contacting sales") |
| Overall usability | Xero is the most complete public experience observed; Digits has the best entry | Strong entry, weakened by routing, consistency and recovery defects |

## 25. Competitive benchmarking scorecard

Scale: 1 = poor, 3 = adequate, 5 = excellent. **Every score is the analyst's judgement from the evidence named in 25.2, not a measurement.** "N/A – not assessed" marks missing evidence. Overall scores are the mean of assessed criteria only, with the count shown.

### 25.1 Scores

| Criterion | Puzzle | QuickBooks | Xero | Digits | Zeni | Pilot | Kruze | Bench |
|---|---|---|---|---|---|---|---|---|
| 1 First-step friction | 4 | N/A – not assessed | 4 | 5 | 1 | 3 | 2 | 4 |
| 2 Pricing transparency | 3 | 4 | 4 | 5 | 2 | 3 | 3 | 4 |
| 3 Navigation simplicity | 3 | 3 | 3 | 4 | 2 | 2 | 3 | 5 |
| 4 Search and findability | 2 | N/A – not assessed | 3 | 1 | 1 | 1 | 4 | 1 |
| 5 Help centre | 4 | N/A – not assessed | 5 | 3 | 1 | N/A – not assessed | N/A – not assessed | N/A – not assessed |
| 6 Accessibility signals | 2 | 3 | 4 | 2 | 1 | 2 | 2 | 1 |
| 7 Mobile basics (375 px) | 4 | N/A – not assessed | 4 | 4 | 3 | 4 | 4 | 3 |
| 8 404 handling | 2 | N/A – not assessed | 5 | 3 | 3 | N/A – not assessed | N/A – not assessed | N/A – not assessed |
| 9 Trust signalling | 3 | 4 | 4 | 4 | 4 | 4 | 5 | 3 |
| **Overall (mean of assessed)** | **3.0 (9 of 9)** | **3.5 (4 of 9)** | **4.0 (9 of 9)** | **3.4 (9 of 9)** | **2.0 (9 of 9)** | **2.7 (7 of 9)** | **3.3 (7 of 9)** | **3.0 (7 of 9)** |

QuickBooks' overall rests on four criteria and should not be ranked against the others.

### 25.2 Basis for each score

| Criterion | Basis |
|---|---|
| 1 First-step friction | Puzzle 4: one click, one required field, social sign-in, but new tab and no trial terms. Xero 4: two clicks, five fields. Digits 5: one click, one field. Zeni 1: seven-field demo form, no product access. Pilot 3: nine fields and a call even for the $99 tier. Kruze 2: 12 or more required fields. Bench 4: no-signup demo, then eight fields and a call |
| 2 Pricing transparency | Puzzle 3: public software prices, but services tab default, bundle without breakdown, cross-page conflicts. QuickBooks 4: five plans with prices; payroll and bookkeeping prices absent. Xero 4: clear plans and table; promo noise and footnote symbols. Digits 5: flat prices, FAQ. Zeni 2: "starting at" only. Pilot 3: slider-dependent, unpriced tiers. Kruze 3: ranges, undisclosed onboarding fee. Bench 4: full prices on the home page; FAQ plan names conflict |
| 3 Navigation simplicity | Puzzle 3: six items plus three actions; label issues. QuickBooks 3 and Xero 3: five items with large multi-column menus. Digits 4: five items, simple dropdowns. Zeni 2: eight items. Pilot 2: roughly 45 menu links plus a banner. Kruze 3: about 30 links. Bench 5: three groups |
| 4 Search and findability | 1 = no search or filters found; 2 = filters on some listings only; 3 = search in the help centre only; 4 = header site search. Puzzle 2; Xero 3; Kruze 4; Digits, Zeni, Pilot, Bench 1 |
| 5 Help centre | Puzzle 4: broad collections, quick start, video guides, many troubleshooting articles; read via a summariser, search not verified. Xero 5: search, role tracks, courses, community. Digits 3: role cards, contact form, no visible search. Zeni 1: FAQ only. Services trio: no public help centre found or not accessible |
| 6 Accessibility signals | Puzzle 2: lang set, alt attributes present, good body contrast, but no skip link, focus outline removed, no statement link recorded. QuickBooks 3: footer accessibility link and stated WCAG 2.2 aim; no VPAT found. Xero 4: published WCAG 2.2 AA statement. Digits 2: skip link, no statement. Zeni 1: neither. Pilot 2 and Kruze 2: alt attributes, no skip link, no statement. Bench 1: form labels in non-standard Unicode characters. **Puzzle was audited more deeply than the others** |
| 7 Mobile basics | No horizontal overflow on all assessed sites. Puzzle 4: small hamburger and close targets, cookie widget overlap. Zeni 3 and Bench 3: cookie notice covers much of the first screen |
| 8 404 handling | Puzzle 2: branded page but dead recovery button. Xero 5: two buttons plus links. Digits 3 and Zeni 3: one working link |
| 9 Trust signalling | Puzzle 3: guarantee, case studies, security page; conflicting counts; G2 3 reviews; SOC 2 status not stated on pages read. QuickBooks 4: review badge with volume. Xero 4: scale; no security link in the US footer as fetched. Digits 4 and Zeni 4: SOC 2 Type II. Pilot 4: logos, case studies. Kruze 5: licence, quantified outcomes. Bench 3: review volume, shutdown history |

## 26. SWOT analysis

| **Strengths** | **Weaknesses** |
|---|---|
| Own ledger with cash and accrual books on every plan [Documented] | Public site routes self-serve visitors to sales (I-01) |
| Short self-serve sign-up [Observed] | Inconsistent prices, trial terms and claims (I-02) |
| Startup metrics and Stripe revenue recognition at $120 [Documented] | Thin independent review base: G2 3, Capterra 0 |
| Human-in-the-loop AI with audit log; opt-in MCP writes [Documented] | Migration is paid and summary-only [Documented] |
| Optional human bookkeeping from $171 bundled [Observed] | Accessibility and recovery defects on the public site (I-04, I-05) |
| Disciplined visual design [Observed] | US and USD only; no inventory, bill pay or native consolidation [Documented] |
| Sandbox and demo library for low-commitment evaluation [Observed] | SOC 2 status not stated on pages read; no accessibility statement found |
| **Opportunities** | **Threats** |
| Incumbent complaints about price rises (QuickBooks) and support access (Xero) [Secondary] | Mercury Books at $35 inside the bank ([Mercury blog](https://mercury.com/blog/introducing-mercury-books)) |
| Owners want AI transparency and a named accountable human; 89% want disclosure ([Karbon](https://karbonhq.com/resources/client-trust-report-2026-karbon/)) | Pilot AI tier at $99; QuickBooks Free; Digits' one-field sign-up and write MCP |
| Displaced or wary Bench customers [Secondary] | Incumbent ledgers reachable from Claude and ChatGPT |
| Services-led rivals close on the 6th to 10th business day; a live ledger is a contrast [Secondary] | Better-funded AI ERP players (Rillet at $1B valuation, Campfire) ([Fortune](https://fortune.com/2026/08/18/rillet-unicorn-1-billion-valuation-series-c-nicolas-kopp-accounting-ai/)) |
| High US business formation: 501,609 applications in October 2026 ([US Census BFS](https://www.census.gov/econ/bfs/current/index.html)) | Own-ledger lock-in concern after Bench; "banks and investors are used to QuickBooks" [Secondary] |
| MCP as a distribution surface | Loss of the accounting-firm channel after the Accrual deal (close unconfirmed) |

## 27. Competitor journey comparison

From landing page to books being set up. Counts come from observed first screens and marketing descriptions; nothing was submitted, and steps after a form are as described by each vendor.

| Product | Clicks from home to first form | Fields on first form | Mandatory human touchpoints before books | Documented steps to first books | Published time to first books | Up-front fee |
|---|---|---|---|---|---|---|
| Puzzle, software | 1 | 3 (1 required) on the first screen; later screens not observed | 0 | Sign-up, then 4 documented setup steps (connect, reconcile, categorise, view statements) | "About 15 minutes" (vendor help article) | None for trial |
| Puzzle, services | 1, then slot selection | 9 required (demo form) | At least 1 (demo or chat); partner firm thereafter | Unknown | Unknown | Software plus service; migration $149 optional |
| QuickBooks Online | At least 2 | Unknown (not observed) | Unknown (not observed) | Unknown | Unknown | None on trial or Free |
| Xero | 2 | 5 | 0 | Not obtained | Unknown | None stated |
| Digits | 1 | 1 | 0 | Help articles: get started, set up business, migrate, start date, parallel close | Unknown | None stated |
| Zeni | 1 | 7 plus an SMS-consent checkbox, then scheduling | At least 2 (demo, 30-minute onboarding call) | Demo, contract, onboarding call, dashboard | Dashboard "within one week" (vendor FAQ) | Unknown |
| Pilot | 0 or 1 | 9 visible (8 required) | 2 (sales call, onboarding team) | 7 | Not published; reports by the 10th or 6th business day once live | One month of bookkeeping |
| Kruze | 0 (anchor) or 1 | 12 required plus conditional and optional | 2, plus a monthly call | 7 | Not published | Per-entity onboarding fee, undisclosed |
| Bench | 0 (anchor) | 8 required, then a calendar slot | 2 (15-minute call, bookkeeper) | 7 | "Set up in minutes" (vendor claim about account connection) | None stated |
| Mercury Books | Unknown (not observed) | Unknown | 0 (inside an existing Mercury account) | Unknown | Unknown | Free through 2026 |

Reading: Puzzle's software path is among the shortest observed, level with Digits on clicks. Its services path looks like the services-led rivals. The site's visual priority is on the longer path.

## 28. Competitive gap analysis

| # | Gap | Competitor evidence | Puzzle today | Direction | Feeds |
|---|---|---|---|---|---|
| G-1 | Stated trial terms at the point of sign-up | Digits and QuickBooks state 30 days | "14-day" on home only | Close | OP-02, R-02, R-09 |
| G-2 | Plan comparison table | Xero, Kruze | None | Close | OP-02, R-08 |
| G-3 | Working, helpful 404 | Xero | Dead button | Close | OP-04, R-03 |
| G-4 | Accessibility statement | Xero; Intuit link | None found | Close | OP-05, R-04 |
| G-5 | Security certification stated | Digits and Zeni state SOC 2 Type II | Not stated on pages read (unknown rather than absent) | Close or clarify | OP-08, R-13 |
| G-6 | Independent review volume | QuickBooks about 3,900 and Xero about 1,700 on G2; Zeni about 80; Pilot about 140 | 3 | Close over time | OP-08, R-13 |
| G-7 | All-plan inclusions without metering | Digits includes bill pay, multi-entity, API and MCP on every plan; no AI credits observed | Seats, features and AI credits gated | Explain rather than copy | OP-02, R-08 |
| G-8 | Migration tooling with documented self-serve paths | Digits help articles, including from Puzzle | Paid, human-run, summary-only | Close on clarity first | OP-06, R-10 |
| G-9 | Site search | Kruze | None visible | Close | OP-03, R-07 |
| G-10 | No-signup product preview | Bench's 90-second demo | Sandbox exists but sits one page away on /see-puzzle | Exploit: surface it | OP-01, R-05 |
| G-11 | Own ledger plus self-serve plus optional humans | No rival in the set combines all three with public software pricing | Present | Defend and state plainly | OP-01, OP-08 |
| G-12 | Live ledger vs monthly delivery | Pilot reports on the 10th or 6th business day | Daily sync [Documented] | Exploit | OP-01 |
| G-13 | Revenue recognition at a mid-tier price | Digits: "coming next" | Included on Complete | Exploit | OP-02 |
| G-14 | Explainable AI with error-rate disclosure | Zeni publishes an error-rate claim; Digits a benchmark (both self-reported) | Four different accuracy figures; provenance labels without reasons | Close | OP-07, R-11, R-14 |

## 29. Existing product UX audit

Scope: public surfaces only (puzzle.io, first auth screens, booking form). The logged-in app was not audited. Visual measurements come from the home page; subpages were read from markup. Each row is marked as a **usability problem** (evidence plus a named principle) or a **design preference** (a judgement call with no demonstrated harm). Severity: Critical, High, Medium, Low.

| ID | Area | Description | Location | Principle | Type | Severity | User impact | Recommended solution |
|---|---|---|---|---|---|---|---|---|
| UX-01 | Visual hierarchy | Eight actionable prompts in the first desktop viewport; "Book a demo" appears twice; the violet "Try for free" is not repeated in the hero | Home, first screen | Hick's law; one primary action per view | Usability problem | Medium | Slower choice; self-serve action least prominent | One primary and one secondary hero CTA (R-05) |
| UX-02 | Visual hierarchy | The page H1 is a 12.6 px eyebrow; the large headline is not a heading | Home, /ai-suite | WCAG 1.3.1; heading semantics | Usability problem | Medium | Screen-reader users hear a label as the page title | Make the headline the H1 (R-04) |
| UX-03 | Typography | Three typefaces with fixed roles; headings never heavier than 500 | Site-wide | Consistency | Design preference (works well) | None | None found | Keep |
| UX-04 | Typography | 12.6 px text for the eyebrow and video chip; 14 px body at 375 px | Home | Legibility guidance for small text | Design preference, borderline | Low | Harder reading for low-vision users | Raise the minimum to about 14 px for functional text |
| UX-05 | Colour contrast | Footer column headings at 2.67:1 | Footer | WCAG 1.4.3 | Usability problem | Medium | Headings hard to read | Darken to at least 4.5:1 (R-04) |
| UX-06 | Colour contrast | Body, nav and button text measure 7.57:1 to 19.71:1 | Home | WCAG 1.4.3 | Strength | None | None | Keep; measure dark bands and subpages, which were not checked |
| UX-07 | Colour contrast | Text over photographs on story cards could not be measured | Home carousel | WCAG 1.4.3 | Unknown | Unknown | Possible low contrast | Test with a scrim or measured overlay |
| UX-08 | Layout consistency | One page skeleton is reused, but the CTA trio changes wording and order page to page | Product and audience pages | Consistency and standards | Usability problem | Low | Uncertainty about whether buttons differ | Fixed CTA set and order (R-05) |
| UX-09 | Layout consistency | Light marketing site hands off to dark auth and booking screens on other hosts | Sign-up, login, cal.com | Consistency | Design preference with a usability edge | Low | Momentary doubt about being in the right place | Shared logo, colours and a "back to puzzle.io" link (R-09) |
| UX-10 | Navigation | Pricing opens on the services tab | /pricing | Match between system and user expectation | Usability problem | High | Software price hidden behind a click | Default to software or route by intent (R-01) |
| UX-11 | Navigation | Header and footer group links differently; "partner" has four meanings; firm page unlinked | Header, footer | Consistency; information scent | Usability problem | Medium | Wrong clicks; missed pages | Align groups; rename (R-07) |
| UX-12 | Navigation | No visible site search; /partners unfiltered | Site-wide | Flexibility and efficiency | Usability problem | Medium | Scrolling and browser find | Header search; directory filters (R-07) |
| UX-13 | Interaction patterns | Dropdowns open on click only and blur the page | Header | Convention | Design preference | None | None found; click-to-open helps keyboard and touch users | Keep; test Escape and arrow keys, which were not tested |
| UX-14 | Interaction patterns | Whole-card links whose accessible name is the full card text, all to the same URL | Home selector | WCAG 2.4.4 link purpose | Usability problem | Low | Long, repetitive link names; identical destination | Short link names; distinct deep links (R-01) |
| UX-15 | Interaction patterns | Eleven identical "Book a demo" links on the add-ons tab | /pricing | WCAG 2.4.4; efficiency | Usability problem | Low | Screen-reader link list is uninformative | Name the add-on in each link |
| UX-16 | Interaction patterns | Dead `#` links, including the 404 "Home" button | 404, /solutions/startup, /see-puzzle | Error recovery | Usability problem | High on 404 | No recovery from the error page | Fix targets; add search and links (R-03) |
| UX-17 | Responsive behaviour | No horizontal overflow at 375 px; grids collapse to one column; banner copy shortened | Home | Responsive design | Strength | None | None | Keep |
| UX-18 | Responsive behaviour | Mobile menu order and Resources contents differ from desktop | Mobile menu | Consistency | Usability problem | Low | Items missing on mobile ("Contact support", calculator) | Same items and order (R-07) |
| UX-19 | Accessibility | Focus outline removed on dropdown toggles, tabs and the menu button | Header, /pricing | WCAG 2.4.7 | Usability problem | High | Keyboard users lose position | Visible focus style (R-04) |
| UX-20 | Accessibility | No skip link; no `main` landmark on home | Home | WCAG 2.4.1, 1.3.1 | Usability problem | Medium | Must tab through the whole header | Add both (R-04) |
| UX-21 | Accessibility | "Guarantee terms" is a non-focusable tooltip | Home | WCAG 2.1.1 | Usability problem | Medium | Terms of the main promise unreachable by keyboard | Make it a link or button to full terms (R-04) |
| UX-22 | Accessibility | Autoplaying, looping videos with no pause control found | Home | WCAG 2.2.2 | Usability problem | Medium | Distraction; no way to stop motion | Add pause; honour reduced motion (R-04) |
| UX-23 | Accessibility | Empty alt on most images; not classified as decorative or informative | 13 pages | WCAG 1.1.1 | Needs classification | Unknown | Possible loss of content | Audit image by image (R-04) |
| UX-24 | Readability | Heading levels skipped; statistics and testimonial quotes marked as H2 | /about, /legal/faq, /for-accounting-firms, /ai-suite | WCAG 1.3.1 | Usability problem | Low | Confusing outline for screen-reader users | Correct heading levels (R-04) |
| UX-25 | Readability | Prices and claims differ between pages; FAQ answer merges two service definitions | /pricing, home, /services | Content consistency | Usability problem | High | Doubt about the real offer | Single source of truth (R-02, R-14) |
| UX-26 | Readability | H1 on /pricing has a missing space in markup ("hand" + break + "them") | /pricing | Text alternatives for assistive technology | Usability problem | Low | Read as one word by text extraction; visual rendering unaffected | Add the space |
| UX-27 | Mobile usability | Hamburger 32 x 32 px; announcement close 12 x 14 px | Mobile header | WCAG 2.5.8 (24 px minimum); 44 px platform guidance | Usability problem for the close icon; borderline for the hamburger | Low | Mis-taps; hit-area padding not measured | Enlarge targets (R-04) |
| UX-28 | Mobile usability | Cookie settings widget overlaps the menu's "Book a demo" button | Mobile menu | Obstruction of controls | Usability problem | Low | Partly covered button | Move or hide the widget when the menu is open |
| UX-29 | Consent | Implied-consent wording; accept button emphasised | Cookie bar | Fair choice; privacy expectations | Usability problem with compliance risk | Low to Medium | Nudged consent | Equal-weight buttons and neutral wording (R-16) |
| UX-30 | Performance | About 20 third-party services; 116 requests; three navigation copies | Home | Efficiency | Not measured | Unknown | Likely slower load | Tag audit; single navigation (R-16) |

## 30. Nielsen's 10 usability heuristics evaluation

This is an **expert heuristic review of public surfaces by one evaluator, not user testing**. In-app remarks are based on help documentation and are marked. Severity: 0 = not a problem, 1 = cosmetic, 2 = minor, 3 = major, 4 = catastrophic. Severity reflects the worst issue under each heuristic.

### 30.1 Visibility of system status

Public site: tabs on /pricing show a selected state, and the mobile menu sets its expanded state. The sign-up screen gives no status about plan or trial, and new tabs open without notice. In app [Documented]: status labels, "Up to date as of", live reconciliation "Difference"; first-sync duration is not stated. **Severity 2.**

### 30.2 Match between the system and the real world

"Partner" covers four concepts; "Find accounting services" opens a pricing tab; "Partners" opens a page headed as integrations. In app [Documented]: "Confirm" means lock, and data can be categorised but unconfirmed, which may not match a founder's idea of "done". **Severity 3.**

### 30.3 User control and freedom

No back-to-site control was seen on the auth and booking screens; videos have no pause control; the 404 page's button does nothing. In app [Documented]: Unconfirm, Unapprove and "Clear locked period" provide undo paths; Reset and Remove are irreversible. **Severity 3.**

### 30.4 Consistency and standards

Prices, trial terms, claims and CTA labels vary by page; header and footer disagree; "Sign in" becomes "Log in"; two listing templates and two integration vocabularies coexist. In app [Documented]: the same object has different paths in the two views. **Severity 3.**

### 30.5 Error prevention

The services slider forces a plan change above $10K and does not revert, which prevents an ineligible combination but can surprise. Duplicate pages for one intent invite stale information. In app [Documented]: Complete is disabled until the difference is $0.00; a warning marks Reset as not recommended; connecting an account twice creates duplicates. **Severity 2.**

### 30.6 Recognition rather than recall

No comparison table means a visitor must remember four cumulative lists; lower-plan limits must be inferred from Scale's "no limits"; the partner directory has no filter. In app [Documented]: saved views, preset chat prompts and provenance labels support recognition. **Severity 2.**

### 30.7 Flexibility and efficiency of use

Deep-linkable pricing tabs and a sandbox are efficient for experts. There is no site search. In app [Documented]: batch categorise, rules, "Select all matching transactions", MCP tools. **Severity 2.**

### 30.8 Aesthetic and minimalist design

The visual system is restrained and consistent (home page inspected). The first screen still carries eight prompts, and identical CTAs repeat down the page. **Severity 2.**

### 30.9 Help users recognise, diagnose and recover from errors

The 404 page states the problem but offers no working way out, no search and no suggestions. In app [Documented]: the help centre has many troubleshooting articles, but many end in contacting support; exact error copy was not seen. **Severity 3.**

### 30.10 Help and documentation

The help centre is broad, with a quick-start guide, video guides and page-by-page summaries [Documented, read via a summariser]. Articles need an "Advanced view" footnote because paths differ; AI credits and trial length are not explained; the changelog URL resolves to the blog. **Severity 2.**

| Heuristic | Severity (0–4) |
|---|---|
| 1 Visibility of system status | 2 |
| 2 Match with the real world | 3 |
| 3 User control and freedom | 3 |
| 4 Consistency and standards | 3 |
| 5 Error prevention | 2 |
| 6 Recognition rather than recall | 2 |
| 7 Flexibility and efficiency | 2 |
| 8 Aesthetic and minimalist design | 2 |
| 9 Error recovery | 3 |
| 10 Help and documentation | 2 |

## 31. Design opportunities

Each opportunity ties an insight to a competitive gap from section 28.

| ID | Opportunity | From insight | Competitive gap | Framing question |
|---|---|---|---|---|
| OP-01 | Intent-based entry | I-01 | G-10, G-11, G-12 | How might the first screen let a visitor say "I'll do it myself" or "do it for me" and follow through consistently? |
| OP-02 | One price truth | I-02 | G-1, G-2, G-7, G-13 | How might every page show the same price, trial and limits from one source? |
| OP-03 | Stable wayfinding | I-03 | G-9 | How might each label open exactly what it says, with search as a fallback? |
| OP-04 | Safe edges | I-04 | G-3 | How might errors and handoffs keep the visitor oriented? |
| OP-05 | Accessible by default | I-05 | G-4 | How might the site and app meet WCAG 2.2 AA and say so? |
| OP-06 | Honest migration | I-08 | G-8 | How might a switcher know before paying exactly what will move and when? |
| OP-07 | Explainable, correctable AI | I-06, I-07 | G-14 | How might each AI entry show why, and each correction teach the system? |
| OP-08 | Proof and portability | I-10 | G-5, G-6, G-11 | How might Puzzle show that books are safe, exportable and independently vouched for? |
| OP-09 | One close, one path | I-09, I-11 | — | How might close and recovery live in one place regardless of view? |
| OP-10 | Lighter, fairer site | I-12 | — | How might the site load less and ask for consent neutrally? |

## 32. Proposed UX improvements

Everything in this section is **proposed**, not existing. Personas: MO, DR, PR. Journey stages follow section 13 numbering. Product-side proposals rest on documentation and thin reviews and must be validated before design.

### 32.1 Public site

| ID | Problem addressed | Insight | Persona | Stage | Proposed solution | User benefit | Business benefit | Priority |
|---|---|---|---|---|---|---|---|---|
| R-01 | PP-04; UX-10, UX-14 | I-01 | MO | 3 | Open /pricing on software plans by default, or on a two-option chooser; deep-link each home selector card to the matching tab | Sees the $30–$360 plans at once | More sign-up starts from pricing [Hypothesis HY1] | Must |
| R-02 | PP-12, PP-03; UX-25 | I-02 | MO, DR | 2, 3 | Show "software $72 + service $99 = $171" as a breakdown; one migration price; trial length and card requirement on every plan card; a short "not a fit if" list | One all-in answer | Fewer pre-sales questions; fewer mis-fit trials | Must |
| R-03 | PP-09; UX-16 | I-04 | All | 1, 2 | Fix the three `#` links; add search, popular links and a help link to the 404 page | Can recover from a wrong URL | Fewer exits from error pages | Must |
| R-04 | PP-11, PP-15, PP-16, PP-17; UX-02, 05, 19–24, 27 | I-05 | PR | 1–3 | Visible focus on all interactive controls; skip link; `main` landmark; correct H1 and levels; footer heading contrast; pause control; guarantee terms as a link; alt-text audit; larger targets; publish an accessibility statement | Can operate the site by keyboard and assistive technology | Lower legal risk; parity with Xero's public statement | Must |
| R-05 | PP-10, PP-14; UX-01, UX-08 | I-01, I-03 | MO, PR | 1, 4 | Hero with one primary and one secondary CTA; add "Try for free" to heroes; one label per destination; "Sign in" everywhere; surface the sandbox | Clear next step | Cleaner funnel measurement | Should |
| R-06 | PP-08 | I-01 | DR | 4 | Demo form with name, work email and company; collect stack details after booking or on the call; offer an on-site chat fallback for visitors without Slack | Less effort before a conversation | More completed bookings [Hypothesis HY3] | Should |
| R-07 | PP-05, PP-06; IA-1 to IA-11; UX-11, 12, 18 | I-03 | PR, DR | 1, 2 | Adopt the proposed IA (section 16): Services and "Who it is for" groups, renamed partner family, aligned header and footer, header search, directory filters, redirects for duplicates | Finds pages by label | Less content debt; better internal linking | Could |
| R-08 | PP-02; O-13 | I-02 | MO, DR | 3 | Plan comparison table with seat, transaction and integration limits; "What is an AI credit?" explainer with examples and what happens at zero | Can predict cost and fit | Fewer surprise limits and support contacts | Should |
| R-09 | PP-23, PP-07; UX-09 | I-02, I-04 | MO | 4 | Trial terms, plan and "no card" or "card required" beside the sign-up form; page title; Puzzle branding and a back link on auth and booking screens; mark new-tab links | Confidence at commitment | Fewer abandoned sign-ups [Hypothesis] | Should |
| R-13 | PP-21; O-45, O-46 | I-10 | DR, MO | 2, 7 | Trust centre: certification status stated plainly, data export and continuity statement, AI-use disclosure, links to independent reviews; a review-collection programme | Evidence that switching is safe | Addresses lock-in objection; closes the review gap | Should |
| R-14 | PP-13 | I-02 | All | 2 | One governed set of numbers (customers, accuracy, integrations) with a date and definition; refresh comparison pages that quote outdated rival prices | Consistent, checkable claims | Credibility with careful buyers | Should |
| R-16 | PP-18; UX-29, UX-30 | I-12 | All | 1 | Tag audit; one responsive navigation; neutral consent wording with equal-weight buttons | Faster, fairer first visit | Lower page weight; lower consent risk | Could |
| R-17 | PP-22 | I-01 | DR | 3 | Online eligibility check and start for Expert Reviewed | Can buy the $171 bundle without a call | Lower cost of sale for the smallest tier | Won't (now) |

### 32.2 Product (requires validation with logged-in research)

| ID | Problem addressed | Insight | Persona | Stage | Proposed solution | User benefit | Business benefit | Priority |
|---|---|---|---|---|---|---|---|---|
| R-10 | PP-01, PP-03 | I-08 | DR | 2, 5 | One migration page with price, a "what moves / what does not" table and a single timeline; an in-app migration status tracker with mapping approval and balance checks | Knows the scope before paying; sees progress | Fewer post-purchase surprises | Should (content), Could (tracker) |
| R-11 | PP-20 | I-06, I-07 | MO, DR, PR | 6 | On each AI suggestion show the reason and source; allow correction without a separate Unconfirm step; offer "apply to similar and remember"; suppress items already dismissed in Accuracy Review | Can judge, fix and teach | Higher trust; fewer repeat errors | Could, after research |
| R-12 | PP-24 | I-09 | PR, MO | 6 | A single Close hub that combines the dashboard workflow, checklist and AI Close; keep object paths the same in both views and vary density instead; one "Invite your accountant" entry | Less relearning | Simpler documentation and support | Could, after research |
| R-15 | PP-19 | I-11 | MO, DR, PR | 5, 6 | Proactive alert when a feed disconnects, with a guided reconnect; sync progress and a "what is missing" list at onboarding; separate destructive actions behind typed confirmation | Self-service recovery | Fewer support contacts at close | Could, after research |
| R-18 | All hypotheses | All | All | All | Run the research plan in section 7.2 | Decisions based on evidence | Avoids building on assumptions | Must |

## 33. Prioritization framework

### 33.1 RICE scoring

**All inputs are estimates by the analyst with no access to Puzzle's data.** Reach is a relative 1–10 index of how many people in the relevant journey meet the issue (10 = nearly every site visitor), not a visitor count. Impact uses the standard 0.25, 0.5, 1, 2, 3 scale. Confidence reflects evidence strength (100% observed defect with a clear fix; 80% observed with assumed behavioural effect; 50% plausible; 30% documentation or thin reviews only). Effort is person-weeks for a small team. Score = Reach x Impact x Confidence / Effort.

| ID | Improvement | Reach | Impact | Confidence | Effort | RICE | Key assumption |
|---|---|---|---|---|---|---|---|
| R-01 | Pricing default and deep links | 6 | 2 | 80% | 1 | 9.6 | Many pricing visitors have self-serve intent |
| R-02 | One price and trial truth | 7 | 2 | 80% | 2 | 5.6 | Inconsistency causes doubt (HY2) |
| R-05 | CTA hierarchy and labels | 10 | 1 | 50% | 1 | 5.0 | Fewer choices speed decisions |
| R-03 | 404 and dead links | 2 | 1 | 100% | 0.5 | 4.0 | Few visitors hit a 404 |
| R-14 | Claims governance | 8 | 0.5 | 80% | 1 | 3.2 | Careful readers notice conflicts |
| R-04 | Accessibility fixes and statement | 2 | 3 | 100% | 2 | 3.0 | Reach counts keyboard and assistive-technology users only |
| R-06 | Shorter demo form | 3 | 2 | 50% | 1 | 3.0 | Sales accepts later qualification |
| R-08 | Comparison table and credits explainer | 6 | 1 | 80% | 2 | 2.4 | Limits exist and can be published |
| R-09 | Sign-up continuity | 4 | 2 | 50% | 2 | 2.0 | Auth page content is configurable |
| R-13 | Trust centre and reviews | 4 | 2 | 50% | 3 | 1.3 | Certification status can be stated |
| R-16 | Tag audit and consent | 10 | 0.5 | 50% | 4 | 0.6 | Performance gain is real (not measured) |
| R-10 | Migration clarity and tracker | 3 | 2 | 50% | 6 | 0.5 | Switchers are a meaningful share |
| R-07 | IA restructure and search | 5 | 1 | 50% | 6 | 0.4 | Tree test confirms the structure |
| R-11 | Explainable, correctable AI | 5 | 3 | 30% | 12 | 0.4 | Reported friction is real and common |
| R-15 | Connection recovery | 3 | 2 | 30% | 6 | 0.3 | Existing health status does not already do this |
| R-12 | Close hub and stable paths | 5 | 1 | 30% | 8 | 0.2 | Overlap confuses users |
| R-17 | Online purchase of Expert Reviewed | 2 | 2 | 30% | 8 | 0.2 | Eligibility can be checked online |

R-18 (research) is not scored; it raises the confidence of every low-confidence row. RICE under-weights R-04 because reach counts only affected users; it is still a Must on the grounds that the defects block a group of users outright.

### 33.2 MoSCoW

| Class | Items | Reason |
|---|---|---|
| Must | R-01, R-02, R-03, R-04, R-18 | Observed defects at the decision stage or blocking access; cheap; research unblocks the rest |
| Should | R-05, R-06, R-08, R-09, R-13, R-14, R-10 (content part) | Clear benefit, moderate effort or cross-team agreement needed |
| Could | R-07, R-11, R-12, R-15, R-16, R-10 (tracker) | Larger changes or weaker evidence; do after research |
| Won't (now) | R-17 | Commercial decision with uncertain demand |

### 33.3 Quick wins vs long-term

| Horizon | Items | What "done" looks like |
|---|---|---|
| Quick wins (days to about four weeks) | R-01, R-02, R-03, R-04 (CSS and markup parts), R-05, R-06, R-09, R-14 | Pricing opens on software; one price, one trial statement; working 404; visible focus and skip link; one hero CTA pair; three-field demo form |
| Medium term (one to three months) | R-08, R-13, R-10 (content), R-16, R-04 (statement and alt audit), R-18 (first round) | Comparison table live; trust centre published; migration scope page; first research readout |
| Long term (a quarter or more) | R-07, R-11, R-12, R-15, R-10 (tracker) | Validated IA; AI reasons and one-step correction; unified close; guided reconnect |

## 34. Final recommendations

1. **Lead with the path the visitor chose.** Open pricing on software plans, put "Try for free" in the hero and deep-link the self-selection cards (R-01, R-05). This addresses the lowest point of the primary journey (PP-04, PP-10; I-01).
2. **Publish one price, one trial and one set of claims.** Show the software plus service breakdown, state trial length and card requirement, settle the migration price and govern the proof numbers (R-02, R-14, R-08; PP-12, PP-13, PP-02; I-02).
3. **Fix the edges this month.** Repair the 404 button and dead links, restore focus styles, add a skip link and main landmark, correct headings and footer contrast, and add trial terms to the sign-up screen (R-03, R-04, R-09; PP-09, PP-15, PP-16, PP-23; I-04, I-05).
4. **Ask less before a sales call.** Reduce the demo form to three fields and give visitors without Slack a chat fallback (R-06; PP-08).
5. **Tell switchers the truth before they pay.** One migration page that says what moves, what does not, how long it takes and what it costs (R-10; PP-01; I-08).
6. **Show proof that survives scrutiny.** State certification status, export and continuity terms and AI use; build an independent review base (R-13; PP-21; I-10).
7. **Research before redesigning the product.** The proposals for explainable AI, a single close hub and guided recovery (R-11, R-12, R-15) rest on documentation and a handful of reviews. Run the section 7.2 plan first (R-18).
8. **Treat the IA restructure as a validated project, not a tidy-up.** Tree-test the proposed structure and the renamed partner family before moving anything (R-07; I-03).

## 35. Expected outcomes and success metrics

No baseline figures were available, and none are invented here. Each target is a **hypothesis to validate**; direction is stated, size is not.

| Outcome | Metric | How to measure | Linked items | Target (hypothesis) |
|---|---|---|---|---|
| Self-serve visitors find the software price | Share of /pricing sessions that view the software plans; time to first plan-card interaction | Web analytics events on tab view and card click; A/B test of default tab | R-01 | Higher share and shorter time than the current default |
| More visitors start a trial from pricing | Click-through from /pricing to sign-up; sign-up starts per pricing session | Analytics funnel | R-01, R-02, R-05 | Increase vs baseline, to be sized after two weeks of baseline data |
| Fewer abandoned sign-ups | Completion rate from the first sign-up screen to account created | Auth and product analytics | R-09 | Increase vs baseline |
| Demo booking is easier | Form completion rate after slot selection | Booking-tool analytics | R-06 | Increase vs baseline, with lead quality checked by sales |
| Price is understood | Share of test participants who state the correct monthly cost for a scenario | Moderated usability test (RQ1, RQ3) | R-02, R-08 | Most participants correct without help |
| Recovery from errors | Exit rate on the 404 page; clicks on recovery links | Analytics | R-03 | Lower exit rate than baseline |
| Accessible public site | WCAG 2.2 AA issues open; keyboard task completion | Automated scan plus manual audit with assistive technology | R-04 | Zero open A and AA failures on key pages |
| Consistent content | Number of pages with conflicting price, trial or claim statements | Quarterly content audit against the single source | R-02, R-14 | Zero conflicts |
| Findability | Tree-test success and directness for ten key tasks | Tree test before and after | R-07 | Higher success on "partner" and "accountant" tasks |
| Migration expectations match delivery | Share of migrated customers who say the scope matched what they expected | Post-migration survey | R-10 | Majority agree; track misses by reason |
| Trust in AI entries | Correction rate; repeat-error rate after a correction; share of confirmed items later unconfirmed | Product event data; trial usability test (RQ5) | R-11 | Fewer repeat errors after correction |
| Close efficiency | Time from month-end to locked period; number of surfaces visited | Product analytics; diary study | R-12 | Shorter time vs baseline |
| Feed recovery | Share of disconnected feeds restored without a support contact; time to restore | Product and support data | R-15 | Higher self-service share |
| Independent proof | Count and recency of reviews on G2 and Capterra | Manual quarterly check | R-13 | Steady growth from 3 on G2 and 0 on Capterra |
| Site weight | Request count and third-party script count on home; Core Web Vitals | Lab and field performance tools | R-16 | Fewer requests than 116; vitals in the "good" range |
| Retention | Trial-to-paid conversion; 90-day retention | Billing and product data | All | Monitor for change after releases; no target set without a baseline |

## Limitations

- **No primary research.** No interviews, surveys, usability tests or analytics. Personas, journeys, emotional scores, hypotheses and RICE inputs are analyst constructs.
- **Logged-in product never observed.** All in-app descriptions come from help articles read through a summariser; UI labels, order and behaviour need checking in the product.
- **Sign-up seen only at the first screen.** Whether a card is required, how many steps follow and what onboarding looks like are unknown.
- **Thin and skewed review evidence.** G2 has 3 reviews (snippet-only), Capterra 0, Product Hunt 33 mostly from 2023 with overlap with vendor testimonials; Reddit remarks are second-hand and undated.
- **Conflicting vendor numbers.** Customer counts (7,000+ vs 10,000+), funding totals and auto-categorisation rates differ by source.
- **Company in transition.** The Accrual deal was announced on 2 September 2026 with no closing announcement found; firm-facing features may change.
- **QuickBooks site largely unobserved** because of bot protection; its scorecard covers four of nine criteria.
- **Uneven audit depth.** Puzzle's site received keyboard, contrast and markup checks; competitor sites did not. Contrast was measured on Puzzle's home page only. The 404 button was tested with a scripted click. Filters, the pricing slider and the billing toggle were not operated.
- **No performance, screen-reader or automated accessibility testing** on any site.
- **Competitor session location** appeared to be outside the US, and all sites were running temporary promotions.
- **Single evaluator.** Heuristic severities and scorecard values are one analyst's judgement.

## References

**Puzzle: site and conversion screens**
- [Home](https://puzzle.io/) · [Pricing](https://puzzle.io/pricing) · [Services](https://puzzle.io/services) · [AI Suite](https://puzzle.io/ai-suite) · [API & MCP](https://www.puzzle.io/api-mcp) · [Integrations](https://puzzle.io/integrations) · [Startups](https://puzzle.io/solutions/startup) · [Small business](https://puzzle.io/small-business) · [For accounting firms](https://puzzle.io/for-accounting-firms) · [Accounting partners](https://puzzle.io/accounting-partners) · [Partners](https://puzzle.io/partners) · [QuickBooks alternative](https://puzzle.io/quickbooks) · [QuickBooks migration](https://puzzle.io/quickbooks-migration) · [Xero alternative](https://puzzle.io/xero-alternative) · [Digits alternative](https://puzzle.io/digits-alternative) · [Pilot alternative](https://puzzle.io/pilot-alternative) · [Kruze alternative](https://puzzle.io/kruze-alternative) · [Bench alternative](https://puzzle.io/bench-alternative) · [See Puzzle](https://puzzle.io/see-puzzle) · [Security](https://puzzle.io/security) · [About](https://puzzle.io/about) · [Testimonials](https://puzzle.io/testimonials) · [Customer stories](https://puzzle.io/customer-stories) · [Blog](https://puzzle.io/blog) · [Search](https://puzzle.io/search) · [Offer 50](https://puzzle.io/offer-50) · [Book a demo page](https://puzzle.io/book-a-demo) · [sitemap.xml](https://puzzle.io/sitemap.xml) · [llms.txt](https://puzzle.io/llms.txt) · [404 test URL](https://puzzle.io/this-page-does-not-exist-xyz)
- [Sign-up screen](https://auth.puzzle.io/u/signup/identifier) · [Login screen](https://auth.puzzle.io/u/login/identifier) · [cal.com booking page](https://puzzle.cal.com/puzzle-team/puzzle-introduction) · [Chat link](https://start-chat.com/slack/puzzle/uixINU)

**Puzzle: blog and help centre**
- [Series A post](https://puzzle.io/blog/puzzle-launches-smart-accounting-software-for-startups-announces-15m-series-a-led-by-general-catalyst) · [$30M post](https://puzzle.io/blog/puzzle-raises-an-additional-30m-to-fuel-a-new-era-of-ai-powered-accounting) · [AI Suite post](https://puzzle.io/blog/puzzle-launches-ai-suite) · [Puzzle 2.0 post](https://puzzle.io/blog/introducing-puzzle-2-0) · [Changelog (blog index)](https://puzzle.io/changelog)
- [Help centre home](http://help.puzzle.io/en/) · [Quick Start Guide](http://help.puzzle.io/en/articles/7179694-quick-start-guide) · [Summary of Puzzle by Page](http://help.puzzle.io/en/articles/6987040-summary-of-puzzle-by-page) · [Categorizing a transaction](http://help.puzzle.io/en/articles/6986880-categorizing-a-transaction) · [Batch Categorize](http://help.puzzle.io/en/articles/8659179-batch-categorize-transactions) · [Confirm & Transaction States](http://help.puzzle.io/en/articles/8598085-confirm-transaction-states) · [AI Categorization Tools](http://help.puzzle.io/en/articles/8600305-ai-categorization-tools) · [Rules and categories](http://help.puzzle.io/en/articles/6986850-rules-and-categories) · [How to Reconcile](http://help.puzzle.io/en/articles/6986882-how-to-reconcile-bank-and-credit-card-accounts-in-puzzle) · [Automated reconciliation](http://help.puzzle.io/en/articles/17631364-automated-reconciliation-in-puzzle) · [Monthly Checklist](http://help.puzzle.io/en/articles/8646694-the-monthly-checklist) · [AI Close](http://help.puzzle.io/en/articles/15138987-month-end-close-with-ai-close) · [Locked Periods](http://help.puzzle.io/en/articles/9854042-locked-periods) · [Stripe revenue recognition](http://help.puzzle.io/en/articles/13563615-puzzle-stripe-integration-automated-revenue-recognition) · [Bills](http://help.puzzle.io/en/articles/10246136-bills-in-puzzle) · [Invoicing](http://help.puzzle.io/en/articles/10246150-invoicing-in-puzzle) · [Cash runway and forecasting](http://help.puzzle.io/en/articles/17631956-cash-runway-and-cash-flow-forecasting-in-puzzle) · [Anomaly and fraud detection](http://help.puzzle.io/en/articles/17631360-anomaly-and-fraud-detection-in-puzzle) · [Find duplicate transactions](http://help.puzzle.io/en/articles/17631361-find-duplicate-transactions-in-puzzle) · [Integrations troubleshooting](http://help.puzzle.io/en/articles/6986854-adding-modifying-and-troubleshooting-integrations) · [Plaid connection errors](http://help.puzzle.io/en/articles/17593446-fixing-bank-connection-errors-plaid) · [Refresh and sync](http://help.puzzle.io/en/articles/15351270-how-to-refresh-and-sync-your-data-in-puzzle) · [Empty dashboard](http://help.puzzle.io/en/articles/18184564-why-is-my-dashboard-empty) · [Migration guide](http://help.puzzle.io/en/articles/8038960-migrating-to-puzzle-guide) · [Migration FAQs](http://help.puzzle.io/en/articles/8038955-migrating-to-puzzle-faqs) · [Invite your accounting firm](http://help.puzzle.io/en/articles/13793529-how-to-invite-your-accounting-firm-to-puzzle) · [Adding users](http://help.puzzle.io/en/articles/6986862-adding-users-managing-ownership-in-your-puzzle-workspace) · [User Permissions](http://help.puzzle.io/en/articles/12601797-user-permissions) · [Multiple companies](http://help.puzzle.io/en/articles/13417493-can-i-manage-multiple-companies-under-one-puzzle-login) · [Classifications FAQ](http://help.puzzle.io/en/articles/9118843-faq-classifications) · [Pricing FAQ](http://help.puzzle.io/en/articles/8891734-faq-pricing) · [Buy AI credits](http://help.puzzle.io/en/articles/16225123-how-to-buy-more-ai-credits-in-puzzle) · [MCP setup](http://help.puzzle.io/en/articles/15331316-how-to-setup-your-puzzle-mcp) · [Non-US companies](http://help.puzzle.io/en/articles/8441394-does-puzzle-work-for-non-us-companies) · [Data after cancellation](http://help.puzzle.io/en/articles/18506039-will-my-data-be-deleted-if-i-cancel-my-subscription) · [Admin Portal](http://help.puzzle.io/en/articles/14031680-managing-your-accounting-firm-in-the-admin-portal)

**Puzzle: press, reviews and interviews**
- [TechCrunch, Feb 2023](https://techcrunch.com/2023/02/16/puzzle-is-building-a-modern-accounting-package-for-todays-api-enabled-startups/) · [CPA Practice Advisor, Accrual deal](https://www.cpapracticeadvisor.com/?p=189565) · [Accounting Today, Accrual](https://www.accountingtoday.com/news/accrual-acquires-puzzles-tech-to-add-to-their-cas-offering) · [Accounting Today, Nov 2024 release](https://www.accountingtoday.com/news/puzzle-launches-automation-for-cash-and-accrual-accounting-in-new-product-release) · [VentureBeat, Brex integration](https://venturebeat.com/technology/brex-turns-accounting-into-a-one-click-setup-with-puzzle-integration-for) · [VentureBeat, Nov 2024](https://venturebeat.com/ai/this-startups-ai-platform-could-replace-90-of-your-accounting-tasks-heres-how) · [GetLatka interview](https://getlatka.com/companies/puzzle.io/interviews/puzzleio-sasha-orloff-2026) · [CB Insights](https://www.cbinsights.com/company/puzzle-financial) · [PitchBook](https://pitchbook.com/profiles/company/438696-55)
- [G2 (snippet)](https://www.g2.com/products/puzzle-financial-inc-puzzle/reviews) · [Capterra](https://www.capterra.com/p/10028909/Puzzle/) · [Product Hunt reviews](https://www.producthunt.com/products/puzzle/reviews) · [Product Hunt launch thread](https://www.producthunt.com/p/puzzle/puzzle-2-0) · [Beancount.io feedback analysis](https://beancount.io/blog/2025/07/27/puzzle-io-user-feedback-analysis) · [The Digital Merchant review](https://thedigitalmerchant.com/?p=61877) · [Tofu review (competitor)](https://www.gotofu.com/blog/puzzle-io-review) · [Software Connect](https://softwareconnect.com/reviews/puzzle-accounting-software/) · [The CFO Club (snippet)](https://thecfoclub.com/tools/puzzle-review/) · [SoftwareFinder](https://softwarefinder.com/accounting-software/puzzle)

**Audience and trust research**
- [Karbon client trust report 2026](https://karbonhq.com/resources/client-trust-report-2026-karbon/) · [IT Brief, Karbon State of AI 2026](https://itbrief.com.au/story/accountants-embrace-ai-tools-as-scepticism-increases) · [QuickBooks Accountant Tech Survey 2025](https://quickbooks.intuit.com/r/small-business-data/accountant-tech-survey-2025/) · [Accounting Today, Intuit 2026 survey](https://www.accountingtoday.com/partnerinsights/article/intuit/intuits-2026-accountant-technology-survey-ai-fragmentation-and-the-future-of-the-profession) · [CFO Dive, accounting graduates](https://www.cfodive.com/news/us-accounting-degree-graduates-drop-talent-shortage/803914/) · [CPA Practice Advisor, small-business time](https://www.cpapracticeadvisor.com/2025/09/15/why-small-businesses-using-ai-are-still-wasting-20-hours-a-week-on-manual-accounting/168927/) · [Adobe Express survey](https://www.adobe.com/express/learn/blog/survey-small-business-owners-wear-many-hats) · [CPA Practice Advisor, Dext survey](https://www.cpapracticeadvisor.com/2026/01/13/are-businesses-losing-money-by-using-chatgpt-style-tax-and-financial-advice/176233/) · [Global Banking & Finance Review](https://www.globalbankingandfinance.com/the-ai-bookkeeping-boom-is-creating-a-new-kind-of-accountability-gap/) · [US Census BFS](https://www.census.gov/econ/bfs/current/index.html)

**Competitors: software**
- QuickBooks: [home](https://quickbooks.intuit.com/) · [pricing](https://quickbooks.intuit.com/pricing/) · [Intuit Intelligence blog](https://quickbooks.intuit.com/r/product-update/intuit-intelligence-ai-business-tax-2026/) · [Intuit accessibility](https://design.intuit.com/quickbooks/brand/design-foundations/accessibility/) · [G2](https://g2.com/products/quickbooks-online/reviews?page=2) · [Capterra](https://www.capterra.com/p/190778/QuickBooks-Online/reviews/)
- Xero: [home](https://www.xero.com/us/) · [pricing](https://www.xero.com/us/pricing-plans/) · [features](https://www.xero.com/us/accounting-software/all-features/) · [JAX](https://www.xero.com/us/jax/) · [sign-up](https://www.xero.com/us/signup/early/) · [accessibility](https://www.xero.com/us/accessibility/) · [Xero Central](https://central.xero.com/0/) · [Xerocon release](https://www.xero.com/us/media-releases/new-ai-innovations-xerocon-denver/) · [Motley Fool AU](https://www.fool.com.au/2026/05/14/xero-fy26-result-revenue-surges-31-but-profit-dips-due-to-melio-acquisition-costs/) · [1News](https://www.1news.co.nz/2026/05/12/xero-chief-apologises-after-days-of-disruptions-for-customers/) · [G2](https://www.g2.com/products/xero/details) · [Capterra](https://www.capterra.com/p/120109/Xero/reviews/)
- Digits: [home](https://digits.com/) · [pricing](https://digits.com/pricing) · [llms.txt](https://digits.com/llms.txt) · [help](https://help.digits.com/) · [sign-up](https://my.digits.com/start/business) · [vs Puzzle](https://digits.com/compare/puzzle/) · [Agentic Close release](https://www.globenewswire.com/news-release/2026/06/08/3308040/0/en/digits-launches-agentic-close-turning-the-ledger-into-a-continuous-close-system.html) · [Write MCP](https://www.cpapracticeadvisor.com/2026/10/13/digits-launches-write-mcp-the-safe-way-for-ai-agents-to-do-accounting/191655/) · [G2](https://www.g2.com/products/digits/reviews)
- Zeni: [home](https://www.zeni.ai/) · [pricing](https://www.zeni.ai/pricing) · [FAQs](https://www.zeni.ai/faqs) · [for firms](https://www.zeni.ai/industries/accounting-firms) · [demo form](https://www.zeni.ai/demo/request) · [MCP](https://www.zeni.ai/product/zeni-mcp) · [G2](https://www.g2.com/products/zeni/reviews)

**Competitors: services-led and indirect**
- Pilot: [home](https://pilot.com/) · [pricing](https://pilot.com/pricing) · [FAQ](https://pilot.com/faq) · [talk to expert](https://pilot.com/talk-to-expert) · [AI Accountant](https://pilot.com/platform/ai-accountant) · [G2](https://www.g2.com/products/Pilot/reviews) · [Trustpilot](https://ca.trustpilot.com/review/pilot.com)
- Kruze: [home](https://kruzeconsulting.com/) · [pricing](https://kruzeconsulting.com/pricing/) · [contact](https://kruzeconsulting.com/contact/) · [about](https://kruzeconsulting.com/about/)
- Bench: [home](https://www.bench.co/) · [pricing](https://www.bench.co/pricing) · [FAQ](https://www.bench.co/faq) · [press release](https://www.bench.co/press-release) · [TechCrunch, shutdown](https://techcrunch.com/2024/12/30/bench-shuts-down-leaving-thousands-of-businesses-without-access-to-their-books) · [Trustpilot](https://www.trustpilot.com/review/bench.co)
- Mercury: [Mercury Books announcement](https://mercury.com/blog/introducing-mercury-books) · [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/09/30/mercury-debuts-accounting-software-for-its-digital-banking-platform/190825/) · [accounting integrations](https://mercury.com/accounting-integrations)
- Ramp: [Accounting Agent](https://ramp.com/blog/accounting-agent-launch) · [Puzzle integration listing](https://ramp.com/integrations/puzzle-financial)
- Brex: [pricing](https://www.brex.com/pricing) · [Accounting API release](https://www.brex.com/journal/press/brex-launches-ai-native-accounting-api)
- Freelance and fractional costs: [NerdWallet](https://www.nerdwallet.com/business/software/learn/bookkeeping-pricing) · [Relay](https://relayfi.com/blog/how-much-to-charge-bookkeeping-services-2026/) · [Pilot fractional CFO guide](https://pilot.com/blog/fractional-cfo-cost-guide)
- AI assistants: [Anthropic, Claude for Small Business](https://www.anthropic.com/news/claude-for-small-business) · [Intuit blog](https://www.intuit.com/blog/news-social/quickbooks-expands-into-claude-and-chatgpt-with-new-sales-invoicing-payroll-and-lending-features/) · [Xero blog](https://blog.xero.com/us/product-updates/claude-for-small-business-chatgpt-ai-integrations-launch/)
- Market context: [Fortune, Rillet](https://fortune.com/2026/08/18/rillet-unicorn-1-billion-valuation-series-c-nicolas-kopp-accounting-ai/) · [SiliconANGLE, Basis](https://siliconangle.com/2026/02/24/ai-accounting-startup-basis-secures-100m-1-15b-valuation-firms-adopt-agent-based-workflows/)
