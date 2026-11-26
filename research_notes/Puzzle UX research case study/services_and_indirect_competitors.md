# Services-led and indirect competitors of Puzzle (puzzle.io) — research notes

Access date for every source below: **24 November 2026** (US market). "Observed" = read directly from the live public page/HTML on that date (no sign-in, no form submitted, no call booked). "Vendor claim" = stated by the company itself and not independently verified. "Unknown" = not found; do not assume.

Method notes for the writer:
- Website evidence was collected from (a) the served HTML of each page, (b) the public form-definition endpoints the pages themselves load (Marketo for Pilot, HubSpot for Bench), and (c) a 375x812 mobile emulation in a browser for the three home pages. The browser pane was shared with other research agents, so only self-verifying measurements (each result carried its own `location.href`) were kept. No screenshots are available.
- Baseline for Puzzle (needed for comparisons, from puzzle.io/pricing): software plans Starter $30/mo, Core $72/mo, Complete $120/mo, Scale $360/mo, all with a self-serve "Try for free" CTA; done-for-you "Core + Expert Reviewed" $171/mo (up to $10K monthly expenses) and "Full Service" (price by expense-band slider, not listed), both sales-led ("Talk to us"/"Book a demo"); add-ons include fractional CFO from $2,400/mo, controller $2,000/mo, tax from $1,250/yr + $250/state, catch-up from $300 per month of books, migration $149/system — [Puzzle pricing](https://puzzle.io/pricing)

---

## 1. Pilot, Kruze, Bench: background, scale, ownership, pricing (Nov 2026), software used, deliverables, turnaround, AI claims, add-ons, onboarding, conversion path

### Takeaway
All three services-led rivals are sales-led (a call is required before books are set up) and all three now publish at least some prices: Pilot from $99/mo (AI-only Essentials) and $299/mo (human-reviewed Core), Kruze $650–$1,500/mo plus an undisclosed per-entity onboarding fee, Bench $199–$649/mo. Pilot and Kruze keep the ledger in QuickBooks Online; Bench uses its own proprietary ledger or the client's QuickBooks. Bench is alive and selling under Employer.com ownership, but trust damage from the December 2024 shutdown persists in reviews.

### Cited Findings

#### PILOT (pilot.com)

Why relevant to Puzzle: the closest services-led rival for venture-backed startups; in 2026 it moved down-market with a $99 AI-only tier that overlaps Puzzle's software price band, while Puzzle moved up into bundled human bookkeeping — the two are converging from opposite ends.

Background, scale, ownership
- Founded January 2017 in San Francisco by Waseem Daher, Jessica McKellar and Jeff Arnold; a few databases say 2016 (conflict) — [Sacra](https://sacra.com/c/pilot/); [Forge Global](https://forgeglobal.com/pilot_ipo)
- Funding: CB Insights counts $161.3M over 7 rounds, latest a $40M Series C extension in March 2021; other databases say $158.3M or "over $150M" (conflict, all approximate) — [CB Insights](https://www.cbinsights.com/company/pilotcom/financials); [Built In SF](https://builtinsf.com/articles/pilot-raises-40m-series-c-extension-hiring-remote-roles)
- Valuation $1.2B set in March 2021 (Bezos Expeditions among backers); no newer priced round found — OUTDATED, 5+ years old — [TechCrunch](https://techcrunch.com/2021/03/27/jeff-bezos-investment-fund-is-backing-a-startup-hoping-to-be-the-aws-for-smb-accounting)
- Customer count, vendor claim, inconsistent across its own pages: "Trusted by 3,500+ growth-driven startups and small businesses" on the home page versus "3,000+" on the AI Accountant page — [Pilot home](https://pilot.com/); [Pilot AI Accountant](https://pilot.com/platform/ai-accountant)
- Headcount estimates 285–416 (third-party, LinkedIn-derived, approximate) — [Latka](https://getlatka.com/companies/pilot)
- Self-description (observed): "the largest startup and small business accounting firm in the US" — [Pilot pricing](https://pilot.com/pricing)
- Legal status (observed footer): "Pilot is not a public accounting firm and does not provide services that would require a license to practice public accountancy." — [Pilot home](https://pilot.com/)
- New product line: "Meridian", "The AI operating system for accounting firms", promoted in a site-wide banner; integrated with QuickBooks Online — [Pilot home](https://pilot.com/); [Meridian blog](https://meridian.pilot.com/blog/quickbooks-mcp-server)

Audience and positioning
- Home H1 (observed): "If you're buried in bookkeeping, who's leading the company?"; positioning line "It's 50/50 people and software" — [Pilot home](https://pilot.com/)
- Solutions menu lists 11 industries including AI, Startup, Small Businesses, Law Firms, Franchises, Accounting Firms — audience is now broader than VC-backed startups — [Pilot pricing](https://pilot.com/pricing)

Pricing as listed (observed in a browser on the live pricing page)
- Essentials: $99/month, "Up to $100,000 in monthly expenses"; AI "categorizes transactions, reconciles accounts, and closes books monthly"; cash-basis only; standard chart of accounts; year-end package; in-app messaging support only — [Pilot pricing](https://pilot.com/pricing)
- Core: "Starts at $299/month billed annually" at the slider's default $9,000 monthly expenses; adds "US-based bookkeeper who handles, explains, and reviews your books", cash or accrual, custom chart of accounts, "Reports on the 10th business day", support in-app, email and phone — [Pilot pricing](https://pilot.com/pricing)
- Custom: no price; adds "Keep your existing QuickBooks account and historical data", "Reports on the 6th business day", full AR/AP, payroll administration, CFO advisory — [Pilot pricing](https://pilot.com/pricing)
- Price conflict / outdated third-party data: NerdWallet and Pilot's own AI-startup landing page still cite Core from $599/month — treat $599 as stale relative to the live pricing page — [NerdWallet](https://www.nerdwallet.com/business/software/learn/pilot-bookkeeping); [Pilot for AI startups](https://pilot.com/solutions/ai)
- Note: a server-side fetch of the pricing page rendered Core as "$0" (JavaScript slider); the browser-rendered value is $299 — [Pilot pricing](https://pilot.com/pricing)
- Onboarding fee: "an onboarding charge equal to one month of bookkeeping"; plans are "based on an annual subscription model" — [Pilot FAQ](https://pilot.com/faq)
- Tax (must be bought with Pilot Bookkeeping): single-member LLC from $1,000+/yr; partnerships/S-corps from $2,000+/yr; C-corps from $2,450+/yr; state filings $250–$500 each — [Pilot pricing](https://pilot.com/pricing)
- CFO services (billed annually): $2,450, $3,150 and $5,250 per month tiers — [Pilot pricing](https://pilot.com/pricing)
- R&D credit: 20% of credit received; stock administration $399/hr (free tier for pre-seed with up to five cap-table holders) — [Pilot pricing](https://pilot.com/pricing)
- Operations (bill pay, invoicing, payroll): volume-priced, no public price — [Pilot pricing](https://pilot.com/pricing)

Software the customer uses
- Ledger is QuickBooks Online: Pilot "does all of its bookkeeping in QuickBooks Online", framed as anti-lock-in (data "goes with you") — [Pilot FAQ](https://pilot.com/faq)
- On the AI tier: "Pilot provisions and manages your QuickBooks Online file with a standard chart of accounts." — [Pilot AI Accountant](https://pilot.com/platform/ai-accountant)
- Customer-facing layer is Pilot's own portal ("user-friendly portal", "real time account data directly in the portal"), with Platform pages for Integrations, Financial Reports, Communication, Dashboards and Insights — [Pilot bookkeeping](https://pilot.com/bookkeeping)

Deliverables and turnaround
- "We deliver monthly P&L, Balance Sheet, and Statement of Cash Flow reports." — [Pilot bookkeeping](https://pilot.com/bookkeeping)
- Turnaround: 10th business day (Core), 6th business day (Custom); none stated for Essentials — [Pilot pricing](https://pilot.com/pricing)
- Support SLA: "strive[s] to respond to inquiries in a business day or less" — [Pilot FAQ](https://pilot.com/faq)

AI claims (vendor claims)
- "Pilot's AI Accountant does the entire bookkeeping cycle, from collecting transaction data to monthly close."; "Pilot only reaches out on the rare occasion when something genuinely needs clarification."; no accuracy percentage published — [Pilot AI Accountant](https://pilot.com/platform/ai-accountant)
- "Instant AI answers about past transactions and current cash flow, plus run scenarios to plan ahead" (Essentials) — [Pilot pricing](https://pilot.com/pricing)

Onboarding as described
- Three marketed steps: Personalized Onboarding ("Your dedicated team learns your business and connects to your financial data sources"), Streamlined Communication, Accurate Books; no timeline, call count or time-to-first-books published — [Pilot bookkeeping](https://pilot.com/bookkeeping)

How a visitor converts (observed)
- Nav CTAs: "Sign In", "Get Started", "Watch our Demo"; "Get Started" (pilot.com/get-started) redirects to /talk-to-expert, page title "Talk to an Expert", heading "Talk to an advisor" — [Pilot talk-to-expert](https://pilot.com/talk-to-expert)
- Home hero embeds a one-field email form (button "Next") leading into the same sales flow; on mobile the button reads "TALK TO OUR TEAM" — [Pilot home](https://pilot.com/)
- Talk-to-expert form (Marketo form 2112, definition read from the public endpoint the page loads): 9 visible inputs + 1 checkbox — First Name*, Last Name*, Email*, Phone (optional), Company Name*, Estimated Monthly Expenses* (5 bands from "Less than $15k" to "$500k+"), industry* (12 options), "Are you part of a franchise business?"*, "What are you hoping to get out of this call?"* (Learn about pricing / Evaluate fit / Just explore), SMS opt-in checkbox; submit button "Schedule my call"; grouped under "Your Contact Information" and "Your Business Details (to get you the right expertise)" — [Pilot talk-to-expert](https://pilot.com/talk-to-expert)
- Page loads ChiliPiper (meeting scheduler) and NeverBounce email validation fields, so submission leads to booking a sales call, not to an account — [Pilot talk-to-expert](https://pilot.com/talk-to-expert)
- No self-serve checkout was found for any tier, including the $99 Essentials tier (every observed "Get Started" path ends at the sales form) — [Pilot pricing](https://pilot.com/pricing)

#### KRUZE CONSULTING (kruzeconsulting.com)

Why relevant to Puzzle: the premium CPA-firm alternative for funded Delaware C-corps — the benchmark for "human expertise and diligence-readiness" that Puzzle's Full Service and fractional CFO add-ons now compete with.

Background, scale, ownership
- "Vanessa Kruze, CPA, is the founder and CEO of Kruze Consulting."; San Francisco HQ (600 California St) — [Kruze about](https://kruzeconsulting.com/about/)
- Licensed CPA firm: "California Board of Accountancy license number 7637" (footer, observed) — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Scale (vendor claims): "800+ VC-backed startups served", "$15B+ raised by clients", "7 Years Straight — Inc. 5000 Fastest Growing Companies" — [Kruze home](https://kruzeconsulting.com/)
- Headline claim: "Kruze Consulting clients are twice as likely to be acquired as the average startup" (cites Carta data: 5.2% of 2018-incorporated startups acquired vs 11.5% of Kruze clients; vendor analysis) — [Kruze home](https://kruzeconsulting.com/)
- Onboarding is run by a 15-person team under a Director of Onboarding — [Kruze author page](https://kruzeconsulting.com/authors/sary-hijazi/)

Audience
- "Kruze specializes in funded Delaware C-Corps that have raised at least $500K in venture capital. We support startups from Pre-Seed to Series C stages." — [Kruze pricing](https://kruzeconsulting.com/pricing/)

Pricing as listed (observed)
- Basic Bookkeeping "$650 - $850 per month" (pre-revenue, seed); Founder Timesaver "$850 - $1,500 per month" ("Most Popular"; adds revenue recognition, earlier financial delivery); Premium "Custom quote" (multi-entity, consolidation, multi-currency, crypto, inventory) — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- All tiers: accrual-basis bookkeeping, dedicated accounting manager, monthly call; Basic and Founder Timesaver "Requires Kruze-Approved Vendors" — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Onboarding fee: "Yes, we charge a one-time onboarding fee to onboard each new entity"; amount not published; "Additional fees may apply if prior financial records need correction." — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Tax, R&D credit, CFO, 409A and audit prep are "Available" add-ons priced by calculator or quote — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Inconsistent older pages on the same site show "from $600" and "$650–$750 / $850–$1,200" (stale landing pages) — [Kruze bookkeeping landing page](https://kruzeconsulting.com/bookkeeping)

Software the customer uses
- QuickBooks Online is the primary ledger (FAQ calls it "industry-leading"); integrations named include Brex, Ramp and Bill.com; "Our proprietary software automatically categorizes transactions" (not named) — [Kruze startup bookkeeping](https://kruzeconsulting.com/startup-bookkeeping/)
- No customer-facing Kruze app/dashboard is described on the pages read; deliverables arrive as monthly financial packets (customer dashboard: Unknown) — [Kruze startup bookkeeping](https://kruzeconsulting.com/startup-bookkeeping/)

Deliverables and turnaround
- "on-time delivery of monthly financial reports, transaction reconciliation and categorization, and a monthly call with your dedicated Controller" — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Monthly packets with income statement, cash flow statement, balance sheet; staff "an average of 10+ years of experience" — [Kruze startup bookkeeping](https://kruzeconsulting.com/startup-bookkeeping/)
- No close-day commitment published; "Earlier Financial Delivery" is a paid-tier feature — [Kruze pricing](https://kruzeconsulting.com/pricing/)

AI claims
- "While we're not developing AI in-house, we leverage these technologies." — Kruze explicitly positions as people-first with partner-tool AI — [Kruze about](https://kruzeconsulting.com/about/)

Onboarding as described
- No public step-by-step or timeline. Its general 90-day guide (published Aug 23, 2026) frames days 1–30 as foundation, 31–60 as tool stack, 61–90 as first monthly close — this is generic advice, not a Kruze service commitment — [Kruze blog](https://kruzeconsulting.com/blog/accounting-for-startups-first-90-days/)

How a visitor converts (observed)
- Primary CTA "Get a Free Consultation" is an in-page anchor (#contact) to a form at the bottom of the home page; nav also has "Contact Us" (/contact/) and a click-to-call phone number (415) 322-1610 — [Kruze home](https://kruzeconsulting.com/)
- Contact form (/contact/, H1 "Accounting expertise built for founders"): 12 required fields + 1 conditional + 1 optional textarea + marketing checkbox — First name*, Last name*, Work email*, Phone*, Company*, Company entity type*, "Are you a VC-backed startup?"*, funding stage*, funding amount*, "Do you plan to convert to a C-Corp in the next 6-12 months?"*, "How can Kruze help?"*, "How did you hear about us?"* (includes an "AI Search" option), "Please specify"*, "Anything we should know before we talk? (optional)"; submit "Start the Conversation" — [Kruze contact](https://kruzeconsulting.com/contact/)
- Pricing-card CTAs "Get started" / "Talk to us" lead to the same consultation path; no self-serve signup or checkout exists — [Kruze pricing](https://kruzeconsulting.com/pricing/)

#### BENCH (bench.co) — current status

Why relevant to Puzzle: the cautionary tale of the category (proprietary-ledger service that collapsed), still a live low-price done-for-you option, and a source of displaced customers Puzzle targets with a /bench-alternative page.

Status and ownership
- Bench suspended operations on 27–28 December 2024; Employer.com announced the acquisition on 30 December 2024, saying customers keep "the same in-house bookkeepers" and access to the platform; quoted: Jesse Tinsley (CEO, Employer.com) and Jennifer Bouyoukos (Chief People Officer, Bench) — [Bench press release](https://www.bench.co/press-release)
- Employer.com's CMO said the platform would be revived; customers staying on would not need the IRS extension Bench had recommended — [TechCrunch](https://techcrunch.com/2024/12/30/bench-shuts-down-leaving-thousands-of-businesses-without-access-to-their-books)
- August 2025: Employer.com announced a consolidation of Bench with Mainstreet Tax Credits and Dough under a "Mainstreet" brand — [Employer.com release via Journal of Cyber Policy](https://journalofcyberpolicy.com/?p=341411)
- November 2026 reality (observed): bench.co is live and still Bench-branded ("© Bench Accounting. All rights reserved."); the FAQ carries a notice "To find out more about the Bench to Employer.com transition click here"; the privacy policy link points to mainstreet.ai; G2 lists the product as "Bench by Employer.com" — [Bench FAQ](https://www.bench.co/faq); [Bench pricing](https://www.bench.co/pricing); [G2 compare](https://www.g2.com/compare/bench-by-employer-com-vs-bookkeeper360)
- Scale (vendor claim): "Trusted by 35,000+ business owners" (likely cumulative; current active customers Unknown) — [Bench home](https://www.bench.co/)

Audience and positioning
- Main-street small businesses, not startups: "from the hair salon on Main Street to the growing digital marketing agency, legal firm, and local coffee shop"; "70 industries and counting"; H1 "Bookkeeping done for you." — [Bench home](https://www.bench.co/)
- "Bench is a bookkeeping service with software built in — not a DIY tool." — [Bench FAQ](https://www.bench.co/faq)

Pricing as listed (observed)
- Bench Bookkeeping: Bookkeeping Light $199/mo (revenue of $250K/yr or less), Bookkeeping $399/mo, Bookkeeping + Tax $649/mo ("MOST POPULAR"); annual prepay 20% off ($1,910 / $3,830 / $6,230 per year) — [Bench home](https://www.bench.co/)
- QBO Bookkeeping (bookkeeper works in the client's QuickBooks): Complexity 1 $399/mo (cash basis, up to 500 transactions/mo), Complexity 2 $699/mo (cash or accrual, up to 2,000), Complexity 3 from $999/mo (unlimited) — [Bench home](https://www.bench.co/)
- Tax: Full-service tax $300/mo or $2,880/yr (12-month commitment); returning customer $1,200/yr; advisory on demand $250 per call — [Bench pricing](https://www.bench.co/pricing)
- Catch-up: free for current-year backlog with an annual plan; custom quote if more than a year behind — [Bench home](https://www.bench.co/)
- Internal inconsistency: the FAQ names different plans ("Bookkeeping Grow" from $199, "Bookkeeping Core" from $399, "Bookkeeping Core + Tax" from $599) and says "Prices shown are starting points and scale with your business's complexity", which conflicts with the home page's "No surprises, no bait-and-switch. What you see is what you pay." and $649 — [Bench FAQ](https://www.bench.co/faq); [Bench home](https://www.bench.co/)
- Terms: "Monthly plans can be cancelled within 15 days of your renewal date; annual plans require 60 days' notice to cancel."; no free trial — [Bench FAQ](https://www.bench.co/faq)

Software the customer uses
- "Bench Bookkeeping: Ongoing monthly books, done for you in Bench's proprietary technology" or "QBO Bookkeeping: Add a fractional bookkeeper to your team, keep your systems in place" — [Bench home](https://www.bench.co/)
- "Your login access isn't removed after your subscription ends, and your reports export to Excel." — [Bench FAQ](https://www.bench.co/faq)

Deliverables, time demands
- Monthly P&L, balance sheet, "Top 10 expenses view", year-end financial package; owner time "about 15 minutes a month" (45 minutes if business and personal are mixed) — [Bench FAQ](https://www.bench.co/faq)
- Bookkeepers "trained in-house through 60+ hours of structured training" — [Bench FAQ](https://www.bench.co/faq)
- No close-day turnaround commitment found on the pages read — [Bench FAQ](https://www.bench.co/faq)

AI claims
- None on the home, pricing or FAQ pages read — [Bench pricing](https://www.bench.co/pricing)

Onboarding as described (observed, "Getting started is simple")
- Step 1 "15-minute call"; Step 2 "Meet your bookkeeper"; Step 3 "We get to work" (catch up past months, reconcile every account); Step 4 "We keep you current" — [Bench home](https://www.bench.co/)
- Claim: "Most owners are set up in minutes. You connect your accounts, meet your bookkeeper, and Bench takes it from there." — [Bench home](https://www.bench.co/)

How a visitor converts (observed)
- Every "Get started" button links to the in-page anchor bench.co/#schedule-call; the old /signup URL redirects there too — the former self-serve signup flow is gone — [Bench home](https://www.bench.co/)
- The schedule section reads "Choose a time below to get started" and loads HubSpot meeting embeds (meetings-na3.hubspot.com/employer/bench-accounting-consultation) — [Bench home](https://www.bench.co/)
- The page also defines a HubSpot form (submit "Book a Call", redirect to a Calendly booking page) with 8 visible required fields: First Name, Last Name, Business name, Email, Phone, average monthly revenue (5 bands), "how do you currently manage your books" (4 options), "How Soon Do You Need Support?" (Now / Just exploring). Whether a visitor sees this form, the meetings embed, or both depends on client-side rendering (not confirmed visually) — [Bench home](https://www.bench.co/)
- Low-friction alternative CTA: "See how Bench works" — "A 90-second interactive demo. No signup, no sales call." — [Bench home](https://www.bench.co/)

#### Puzzle's own comparison pages (BIASED vendor source — use only as Puzzle's framing)
- vs Pilot: Puzzle stresses Pilot's 10th/6th business-day reporting versus "a live ledger between closes", tax that "has to be bought with Pilot Bookkeeping", and R&D at "20% of the credit you receive" versus Puzzle's 1.5% of qualified research expenses — [Puzzle /pilot-alternative](https://puzzle.io/pilot-alternative)
- vs Kruze: "Kruze Basic is $650–$850/mo and Founder Timesaver is $850–$1,500/mo, plus a one-time onboarding fee per entity." versus Puzzle Full Service from $499/mo per entity plus a software plan — [Puzzle /kruze-alternative](https://puzzle.io/kruze-alternative)
- vs Bench: references that Bench "paused operations in December 2024"; frames switching as "a planning question, not a rescue" — [Puzzle /bench-alternative](https://puzzle.io/bench-alternative)
- Puzzle's stated migration time: "Simple migrations usually take about 3–5 business days." — [Puzzle /pilot-alternative](https://puzzle.io/pilot-alternative)
- Note: Puzzle's comparison pages quote "Expert Reviewed $99/mo per entity"; the pricing page shows "Core + Expert Reviewed $171/mo" — consistent only if $99 is added to the $72 Core plan — [Puzzle pricing](https://puzzle.io/pricing)

### Inferences
- Feature-matrix values that can be filled without guessing: Own ledger — Pilot No (QBO), Kruze No (QBO), Bench Yes (proprietary) or QBO; Customer dashboard — Pilot Yes, Bench Yes, Kruze Unknown; Accrual — Pilot Core+ only, Kruze all tiers, Bench only on QBO Complexity 2+ (proprietary-ledger accrual Unknown); Public pricing — Pilot partial, Kruze ranges, Bench full; Self-serve signup — none of the three; Free trial — none (Bench explicitly none; Pilot and Kruze none found); Tax — all three; CFO — Pilot and Kruze yes, Bench not offered on pages read; Named AI product — Pilot only.
- Pilot is the most direct strategic threat: its $99 AI tier undercuts Puzzle's $120 Complete plan while including the bookkeeping outcome, though it is cash-basis only and still gated behind a sales call.
- Kruze is roughly 4–9x Puzzle's "Core + Expert Reviewed" price; it competes on CPA licensure, diligence-readiness and M&A outcomes rather than product.
- Bench's removal of self-serve signup and its plan-name inconsistencies suggest a business still being restructured under Employer.com; its target (main-street SMBs) overlaps Puzzle only at the smallest-company edge.
- Lock-in narrative: Pilot and Kruze can credibly say "your books live in QuickBooks"; Bench (proprietary) and Puzzle (own ledger) both need an explicit data-portability story, and Bench's collapse makes that story salient.

### Gaps
- Kruze founding year (widely reported as 2012) and headcount were not confirmed on a page read in this session; ownership (independent vs investor-backed) Unknown.
- Pilot: no funding or valuation news after 2021 found; revenue Unknown; launch date of AI Accountant and of the $99 Essentials tier not confirmed.
- Time from signing to first delivered books is not published by Pilot, Kruze or Bench.
- Kruze onboarding fee amount is not published; Bench's active customer count after the acquisition is Unknown.
- Whether "Mainstreet" branding is being applied to Bench customers in-product could not be verified (requires login).

---

## 2. Mercury, Brex, Ramp: native accounting functionality in 2026, pricing, partner vs substitute

### Takeaway
Mercury crossed the line from partner to direct substitute on 16 September 2026 by launching Mercury Books, a native double-entry ledger at $35/month (free through 2026). Ramp and Brex remain "automation layers" that code, review and sync to an external ledger — complements that still integrate with Puzzle — but both are pushing AI agents deeper into close work, and Brex chose Rillet and Campfire (not Puzzle) as launch partners for its Accounting API.

### Cited Findings

Mercury
- Mercury Books announced 16 September 2026: "Mercury Books is a full double-entry accounting engine, supporting accrual or cash basis"; pulls transactions from banking, cards, invoicing and bill pay; categorizes and reconciles in real time; P&L, balance sheet, cash flow statement — [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- Positioned as a replacement, not an integration: built to replace QuickBooks or another tool rather than sync with it — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/09/30/mercury-debuts-accounting-software-for-its-digital-banking-platform/190825/)
- Pricing: free for all Mercury customers through end of 2026, then $35/month; requires a Mercury account — [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- Bookkeeping service not included; Mercury "can match" users with a recommended bookkeeping partner; bookkeepers can be invited with unlimited seats at no extra cost — [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- AI: users can ask "Mercury Command" questions about the books or hand off bookkeeping tasks in plain language; a full accounting API and an MCP layer that "will let AI agents handle bookkeeping tasks end-to-end" are announced as coming, not shipped — [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- Pre-existing automations: "Let AI automatically code your transactions and expenses."; "Easily sync with QuickBooks, NetSuite, and Xero."; QuickBooks/Xero enriched automations free; NetSuite automations need a paid plan — [Mercury accounting integrations](https://mercury.com/accounting-integrations)
- Plans: base $0, Plus $29.90/mo, Pro $299/mo (Pro includes NetSuite categorizations) — [Mercury accounting integrations](https://mercury.com/accounting-integrations); [Mercury vs Ramp](https://mercury.com/compare/ramp-vs-mercury)
- Mercury's own integrations page names only QuickBooks Online, NetSuite and Xero — Puzzle is not listed there — [Mercury accounting integrations](https://mercury.com/accounting-integrations)
- Puzzle side: Puzzle documents a direct Mercury integration (authorize from Puzzle's Integrations page; syncs at least daily) and claims "50% faster reconciliations with Mercury" (vendor claim) — [Puzzle Mercury integration](https://puzzle.io/integrations/mercury)

Ramp
- Accounting Agent launched 12 February 2026: codes and reviews spend, auto-syncs routine transactions, accrues unready items at month-end, reconciles with the ERP; "Ramp takes the first pass for you, coding every line item, reviewing every transaction" — [Ramp blog](https://ramp.com/blog/accounting-agent-launch)
- Availability: "Accounting teams on Ramp Plus can start using the Accounting Agent today." — [Ramp blog](https://ramp.com/blog/accounting-agent-launch)
- Vendor claims: "3.5x more transactions coded automatically compared to legacy tools"; "98% accuracy when Ramp determines a transaction is 'ready to sync'"; "close happens 3x faster" (internal data) — [Ramp blog](https://ramp.com/blog/accounting-agent-launch)
- No native general ledger: the agent works alongside the customer's ERP/GL; nothing posts without review controls set by the customer — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/02/12/ramp-unveils-accounting-agent-to-streamline-bookkeeping/177952/)
- Ramp Stack (2026): lets accounting firms "deploy agents to run the full close across single-entity clients on QuickBooks Online" — a move into the close itself, sold to firms — [Ramp blog](https://ramp.com/blog/how-finance-teams-use-ramp-stack)
- Pricing: Free $0; Plus $15 per user/month (plus an unpublished platform fee per third parties); Enterprise by quote — [Corpay summary of Ramp pricing](https://www.corpay.com/resources/blog/ramp-pricing); [Rho](https://www.rho.co/blog/ramp-alternatives)
- Partner status: Ramp lists "Puzzle Financial" as an integration and has a support article for it; Puzzle says it pulls all Ramp card transactions and attached receipts — [Ramp integration listing](https://ramp.com/integrations/puzzle-financial); [Ramp support](https://support.ramp.com/puzzle-integration-overview); [Puzzle Ramp integration](https://puzzle.io/integrations/ramp)
- Ramp also runs an accountant partner directory that lists Kruze — [Ramp accountants directory](https://accountants.ramp.com/kruze-consulting)

Brex
- Ownership: Capital One announced the acquisition of Brex for $5.15B in January 2026; reported closed 7 April 2026 — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/01/27/brex-announces-ai-native-accounting-api-for-erp-automation/176930/); [Ramp blog (competitor source)](https://ramp.com/blog/capital-one-brex-deal-startups)
- AI-native Accounting API announced 21 January 2026 to keep accounting data continuously synced with ERPs; launch partners are Rillet and Campfire — [Brex press release](https://www.brex.com/journal/press/brex-launches-ai-native-accounting-api)
- Pricing page (observed via fetch): Essentials $0 per user/month (accounting integrations, AI-powered custom rules, automated accounting field mapping); Premium $12 per user/month (customizable ERP integrations, custom mapping with AI rule suggestions, multi-entity); Enterprise custom — [Brex pricing](https://www.brex.com/pricing)
- No native general ledger or close tool is mentioned on Brex's pricing page; only NetSuite is named there — [Brex pricing](https://www.brex.com/pricing)
- Brex agents (vendor claim) handle expense management, compliance, spend audit and exception resolution — [Brex intelligence](https://brex.com/intelligence)
- Partner status: Puzzle says customers connect from the Brex dashboard and Brex "syncs" enriched expense data to Puzzle's general ledger; Puzzle claims 98% of Brex transactions categorized (vendor claim) — [Puzzle Brex integration](https://puzzle.io/integrations/brex)

### Inferences
- Classification for the report: Mercury = partner AND substitute (now a direct ledger competitor at a lower price than Puzzle Core for Mercury-banked startups); Ramp = partner/complement moving toward substitute for the close workflow (still needs a GL); Brex = partner/complement with weakening strategic alignment (Capital One ownership; chose Rillet/Campfire as API launch partners).
- Mercury Books is the single biggest 2026 change in Puzzle's indirect competition: Puzzle's distribution has leaned on Mercury-banked startups, and Mercury now offers "good enough" books inside the bank with zero migration.
- All three platforms bundle auto-categorization for free or near-free, commoditizing the feature Puzzle's Starter plan leads with ("auto-categorizes 85–90% of transactions"); Puzzle's differentiation has to rest on the ledger, accrual/revenue recognition, multi-source data (Stripe, payroll) and the services layer.
- Mercury's planned MCP layer plus Ramp's and Brex's agents indicate the platforms intend agents — theirs or third-party — to do bookkeeping where the money sits.

### Gaps
- Mercury Books feature depth (revenue recognition, multi-entity, class tracking, non-Mercury bank feeds, audit trail) was not verified; treat as Unknown.
- Whether Mercury still actively promotes Puzzle as a partner after launching Books is Unknown (Puzzle is absent from Mercury's integrations page read).
- Ramp's and Brex's own current pricing pages were not read in a browser; Ramp figures come via third parties citing Ramp's page; the Ramp platform fee amount is unpublished.
- Whether Brex's Accounting API has been extended to Puzzle is Unknown.

---

## 3. Spreadsheets plus a freelance bookkeeper or fractional CFO

### Takeaway
The do-it-yourself stack costs roughly $300–$1,500/month for a freelance bookkeeper and $3,000–$12,000/month for a fractional CFO, with wide variation; published ranges mostly come from sellers of the service. It wins on flexibility and personal trust and loses on real-time visibility, continuity and scalability.

### Cited Findings
- Freelance bookkeeper hourly: US guides cluster at $30–$90/hour; Upwork's listed average is $43/hour with many charging up to $80+ — [NerdWallet](https://www.nerdwallet.com/business/software/learn/bookkeeping-pricing); [Beancount guide](https://beancount.io/blog/2026/10/05/how-much-does-a-bookkeeper-cost-2026-pricing-guide)
- Monthly packages: $250–$1,200/month (Beancount) or $300–$1,500/month retainers (Relay); NerdWallet says bookkeeping "typically costs around $300 per month" — [Beancount guide](https://beancount.io/blog/2026/10/05/how-much-does-a-bookkeeper-cost-2026-pricing-guide); [Relay](https://relayfi.com/blog/how-much-to-charge-bookkeeping-services-2026/); [NerdWallet](https://www.nerdwallet.com/business/software/learn/bookkeeping-pricing)
- Payscale's freelance bookkeeper average of $20.17/hour reflects pay rather than client bill rates (treat as a floor) — [Payscale](https://www.payscale.com/research/US/Job=Freelance_Bookkeeper/Hourly_Rate)
- Outsourced bookkeeping overall: $160–$2,000/month depending on volume and scope — [Cocountant 2026 guide](https://cocountant.com/blog/bookkeeping/outsourced-bookkeeping-costs-2026-pricing-guide/)
- Fractional CFO: $150–$450/hour or $3,000–$12,000/month on retainer, with $5,000–$8,000 the most-cited average; early-stage startups typically $3,000–$5,000/month; fundraise preparation $10,000+ — [Pilot blog (seller source)](https://pilot.com/blog/fractional-cfo-cost-guide); [Kruze blog (seller source)](https://kruzeconsulting.com/blog/startup-cfo-charges/)
- Light retainers (8–10 hours/month) at $1,400–$2,800/month for seed-stage companies — [Futureproof (seller source)](https://www.runfutureproof.com/blog/fractional-cfo-rates)
- Productized comparators: Pilot CFO $2,450–$5,250/month; Puzzle fractional CFO from $2,400/month including 8 hours — [Pilot pricing](https://pilot.com/pricing); [Puzzle pricing](https://puzzle.io/pricing)

### Inferences
- Why founders choose it (reasoned, not sourced): lowest cash outlay at pre-seed, no annual contract or onboarding fee (versus Pilot's one-month fee and Kruze's per-entity fee), a known individual recommended by an investor or lawyer, and spreadsheets' total flexibility for models and board reporting.
- Weaknesses (reasoned): books are only as current as the freelancer's last session; single-person dependency and no backup; inconsistent accrual/GAAP quality that surfaces in due diligence; manual re-keying between ledger and spreadsheet; no audit trail in spreadsheets; cost rises linearly with hours.
- Against this alternative Puzzle's "Core + Expert Reviewed" at $171/month undercuts the low end of freelancer retainers, and its CFO add-on prices at the low end of market retainers.

### Gaps
- No independent survey found quantifying what share of seed-stage startups use spreadsheets plus a freelancer; no neutral (non-seller) fractional CFO rate benchmark found.
- Reasons-for-choice and weaknesses above are analyst inferences, not founder-research findings.

---

## 4. General-purpose AI assistants connected to financial data

### Takeaway
By late 2026 both Claude and ChatGPT have first-party connections into QuickBooks and Xero, and Anthropic sells a packaged "Claude for Small Business" with QuickBooks included — but every one of these depends on an existing ledger as the system of record. They threaten the analysis/Q&A and task-execution layer of accounting software more than the ledger itself.

### Cited Findings
- Anthropic "Claude for Small Business": a package of connectors and ready-to-run workflows including Intuit QuickBooks, PayPal, HubSpot, Canva, Docusign, Google Workspace and Microsoft 365; "Claude does the work; you approve before anything sends, posts, or pays." — [Anthropic](https://www.anthropic.com/news/claude-for-small-business)
- Launch date reported as 13 May 2026 by a third-party blog only (unverified) — [DEV Community](https://dev.to/akaranjkar08/claude-for-small-business-15-workflows-setup-guide-2026-4kak)
- Intuit ships a QuickBooks connector in Claude and a QuickBooks plugin in ChatGPT, expanded with sales invoicing, payroll and lending features; "Your data stays within our Intuit systems and is never used to train foundation models." — [Intuit blog](https://www.intuit.com/blog/news-social/quickbooks-expands-into-claude-and-chatgpt-with-new-sales-invoicing-payroll-and-lending-features/)
- A beta "Intuit QuickBooks Labs" connector listing describes categorizing bank transactions, reconciling accounts, sending invoices and running reports from Claude — [Claude connectors directory](https://claude.com/marketplace/connectors/intuit-quickbooks-labs)
- Xero: expanded Anthropic partnership with Claude for Small Business workflows, and a Xero plugin in ChatGPT covering P&L, balance sheet, invoices and bills — [Xero blog](https://blog.xero.com/us/product-updates/claude-for-small-business-chatgpt-ai-integrations-launch/)
- Pilot's Meridian publishes free MCP connectors for QuickBooks and Xero usable from Claude, ChatGPT and other MCP clients, with read-only or read-write access per organization — a services competitor using assistants as distribution — [Xero app store](https://apps.xero.com/app/ai-agent-connector-by-meridian); [Claude connectors directory](https://claude.com/connectors/meridian-connector-for-quickbooks)
- Mercury plans an MCP layer so AI agents can "handle bookkeeping tasks end-to-end" in Mercury Books (announced, not shipped) — [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- Puzzle's own plans include an "AI Suite (Chat, Cowork, Close)" on every tier with metered AI credits (25 lifetime on Starter/Core; 100/month on Complete) — [Puzzle pricing](https://puzzle.io/pricing)
- Risk evidence: 31% of accountants and bookkeepers surveyed see mistakes from wrong AI-generated financial or tax advice weekly; most common are misread business expenses (44%) and incorrect tax claims (43%); 50% of UK firms surveyed saw client financial losses (Dext-commissioned; about general chatbots, vendor-interested) — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/01/13/are-businesses-losing-money-by-using-chatgpt-style-tax-and-financial-advice/176233/); [Accountancy Age](https://accountancyage.com/2026/01/08/ai-slop-in-the-books-the-rising-cost-of-fixing-chatbot-errors/)
- Ramp claims its Stack agents outscored general-purpose models on 200+ accounting tasks (vendor-run benchmark) — evidence that specialists market against general assistants — [Ramp blog](https://ramp.com/blog/numeric-vs-truewind-vs-ramp-stack)

### Inferences
- Threat: a founder with QuickBooks or Xero plus Claude/ChatGPT gets conversational reporting, categorization help and invoice actions without buying an "AI-native" ledger; this erodes the novelty of Puzzle's AI chat and insights features and strengthens incumbents' ledgers.
- Complement: assistants need a clean, structured, permissioned ledger; no evidence was found of a first-party Puzzle connector/MCP server for Claude or ChatGPT, which is a strategic gap relative to Intuit, Xero and (soon) Mercury.
- General assistants carry no accountability for correctness; a dedicated ledger with human review (Puzzle Expert Reviewed, Pilot Core) can position on auditability and liability.

### Gaps
- Whether Puzzle offers an MCP server or assistant connector in November 2026 was not verified (Unknown).
- No dedicated OpenAI first-party finance/accounting agent product was found in this search; an "Intuit–OpenAI partnership" was not confirmed beyond the QuickBooks plugin.
- Usage/adoption numbers for these connectors were not found.

---

## 5. Website UX evidence for Pilot, Kruze, Bench (directly observed, 24 Nov 2026)

### Takeaway
Bench has the clearest pricing and the lightest first step (a 90-second no-signup demo); Kruze is the only one with site search and the only one with a long qualifying form (12+ required fields); Pilot has the heaviest navigation and the most confusing pricing presentation (slider-dependent price, stale $599 figures elsewhere). None of the three links an accessibility statement, and none offers self-serve signup.

### Cited Findings

| Criterion | Pilot | Kruze | Bench |
|---|---|---|---|
| Top-nav structure | Why Pilot; Platform (5 items); Watch our Demo; Solutions (8 services + 11 industries); Pricing; Resources (7 + What's New 4 + Playbooks 5); Meridian; Sign In; Get Started, plus a Meridian announcement banner | Services (4 groups, 13 items); Pricing; Company (5); Resources (2 groups, 11 items); phone number; Contact Us; theme toggle; plus a tax-bill announcement banner | Services (4); Pricing; Resources (5); Log in; See How Bench Works |
| Site search | None found in HTML | Yes ("Search" button in header) | None found |
| Pricing clarity | Public but partial: $99 and "starts at $299" depend on an expense slider; Custom and Operations unpriced | Public ranges ($650–$850, $850–$1,500), Premium "Custom quote"; onboarding fee undisclosed | Fully public per plan, monthly and annual; shown on the home page itself |
| Primary CTA | "Get Started" (nav) / hero email field with "Talk to our team" | "Get a Free Consultation" | "See how Bench works" (hero) / "Get started" (plans) |
| Clicks from home to first form | 0 (hero email field) or 1 (Get Started to /talk-to-expert) | 0 page loads (anchor to on-page form) or 1 (Contact Us) | 0 page loads (anchor to #schedule-call on the home page) |
| Form fields | 9 visible (8 required) + SMS opt-in checkbox | 12 required + 1 conditional + 1 optional + marketing checkbox | 8 required (HubSpot form), then a calendar slot |
| Help/resources | Resource Hub, Blog, Events, Glossary, Vendor Database, calculators, playbooks, FAQ; no public help centre found | Startup Q&A knowledge base, Blog, Case Studies, calculators, accounting dictionary, free models | Blog, free calculators, templates, tax resource hub, "Rate My Books" quiz, FAQ page |
| Trust signals | "Trusted by 3,500+", customer logos, case studies, "largest ... accounting firm in the US" | "800+", "$15B+", Inc. 5000 x7, CPA licence number, Carta-based acquisition statistic, named testimonial, Security page | "1,000 five-star reviews on Trustpilot", "35,000+ business owners", verified-review quotes linking to Trustpilot, Security page |
| Accessibility statement link | None found | None found | None found |

Sources for the table: [Pilot home](https://pilot.com/); [Pilot pricing](https://pilot.com/pricing); [Pilot talk-to-expert](https://pilot.com/talk-to-expert); [Kruze home](https://kruzeconsulting.com/); [Kruze pricing](https://kruzeconsulting.com/pricing/); [Kruze contact](https://kruzeconsulting.com/contact/); [Bench home](https://www.bench.co/); [Bench pricing](https://www.bench.co/pricing); [Bench FAQ](https://www.bench.co/faq)

Additional observed details
- Pilot footer (observed): Services, Industries, Resources, Company columns; legal links are Website Terms of Use, Privacy Policy, Cookie Notice, Client Services Agreement — no accessibility link — [Pilot home](https://pilot.com/)
- Pilot loads OneTrust (cookie consent), Marketo and ChiliPiper scripts — [Pilot home](https://pilot.com/)
- Pilot pricing page has four tabs (Bookkeeping, Tax, CFO, Operations) and a Monthly/Annually toggle — [Pilot pricing](https://pilot.com/pricing)
- Kruze footer (observed): Privacy Policy, Terms of Service, "Do Not Sell or Share My Personal Information", Cookie Preferences, Security; an affiliate-advertising disclosure; no accessibility link; offers a light/dark "Theme" control — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Kruze pricing page includes a 20-row plan comparison table and a five-question FAQ — [Kruze pricing](https://kruzeconsulting.com/pricing/)
- Bench footer (observed): Privacy Policy, Terms of Service, Cookie Policy, Security; no accessibility link — [Bench home](https://www.bench.co/)
- Bench accessibility defect (observed in the form definition): field placeholders and one label are written in Unicode "mathematical sans-serif" characters rather than plain text (e.g. the "How Soon Do You Need Support?" label), and most fields have empty labels with placeholder-only prompts — likely to be misread or skipped by screen readers — [Bench home](https://www.bench.co/)
- Bench presents a OneTrust cookie banner with equal-weight "Reject All" and "Accept All Cookies" buttons plus "Cookies Settings" — [Bench home](https://www.bench.co/)
- Bench has a live-chat launcher ("Hello, have a question?") on the home page — [Bench home](https://www.bench.co/)

Mobile behaviour at 375x812 (emulated, home pages only)
- Pilot: no horizontal overflow (scroll width 375); first screen shows the Meridian banner, logo, an email field (327x50 px) and a "TALK TO OUR TEAM" button (327x58 px); H1 at 40px; no cookie banner appeared in this session; all 124 images carry an alt attribute; no skip-to-content link detected; `lang="en"` — [Pilot home](https://pilot.com/)
- Kruze: no horizontal overflow; first screen shows a dismissible announcement, logo, 40x40 px "Open menu" button, search button and a "Get a Free Consultation" button (233x48 px); H1 33.6px; all 10 images have an alt attribute; no skip link detected; `lang="en"` — [Kruze home](https://kruzeconsulting.com/)
- Bench: no horizontal overflow; first screen shows logo, "See how Bench works" button (335x52 px), a chat launcher (56x56 px) and a cookie banner whose three stacked full-width buttons (each 335x41 px) occupy much of the first view; H1 29px; all 6 images have an alt attribute; no skip link detected; `lang="en"` — [Bench home](https://www.bench.co/)

### Inferences
- Suggested 1–5 scorecard inputs (analyst judgement from the evidence above; the writer should confirm before publishing):
  - Pricing transparency: Bench 5, Pilot 3, Kruze 3.
  - Navigation simplicity: Bench 5, Kruze 3, Pilot 2 (roughly 45 menu links plus banner).
  - Conversion friction (lower friction = higher score): Bench 4 (demo without signup, 8 fields), Pilot 3 (9 fields, call required even for $99 tier), Kruze 2 (12+ required qualifying fields).
  - Findability/search: Kruze 4, Pilot 2, Bench 2.
  - Trust signalling: Kruze 5 (licence, quantified outcomes), Pilot 4, Bench 3 (strong review volume but shutdown history and inconsistent plan names).
  - Mobile basics: all three 4 (no overflow, large tap targets); Bench loses first-screen space to the cookie banner.
  - Accessibility signals: none publishes a statement; Bench has a concrete form-label defect; Pilot and Kruze 3, Bench 2 (limited automated signals only, not an audit).
- Kruze's long form doubles as qualification (it screens out non-VC-backed companies), which fits its premium positioning but is the worst experience for an early founder who just wants a price.
- Pilot's paradox: a $99 AI product that should be self-serve is sold through the same sales form as a custom engagement.

### Gaps
- No full accessibility audit (contrast, keyboard order, focus states) was done; only automated signals were collected.
- Desktop visual layout and above-the-fold composition were not captured as screenshots; visual design quality cannot be scored from these notes.
- Whether Pilot shows a cookie banner to US visitors was not conclusively determined (OneTrust is loaded, but no banner rendered in this session).
- Which of Bench's two booking mechanisms (HubSpot form vs meetings embed) is visible to a user was not visually confirmed.
- Pilot and Kruze logged-in help centres/support portals were not accessible publicly.

---

## 6. Task-step comparison: "landing page to books being set up"

### Takeaway
Each services-led competitor requires at least one synchronous human touchpoint (a sales or intro call) before any account exists — 6 to 7 documented steps with 2 to 4 human touchpoints — whereas Puzzle's software path is a self-serve "Try for free" signup with zero mandatory human contact. Puzzle's own done-for-you tiers, however, revert to a sales-led "Talk to us" path.

### Cited Findings

Pilot — documented steps
1. Land on home; enter email in hero or click "Get Started" — [Pilot home](https://pilot.com/)
2. Complete "Talk to an advisor" form (9 fields) and click "Schedule my call" — [Pilot talk-to-expert](https://pilot.com/talk-to-expert)
3. Pick a call slot (ChiliPiper scheduler loaded on page) — [Pilot talk-to-expert](https://pilot.com/talk-to-expert)
4. Sales call (human touchpoint 1)
5. Agree annual subscription and pay onboarding charge "equal to one month of bookkeeping" — [Pilot FAQ](https://pilot.com/faq)
6. "Personalized Onboarding": dedicated team "learns your business and connects to your financial data sources" (human touchpoint 2); Pilot provisions the QuickBooks Online file on the AI tier — [Pilot bookkeeping](https://pilot.com/bookkeeping); [Pilot AI Accountant](https://pilot.com/platform/ai-accountant)
7. First monthly reports by the 10th (Core) or 6th (Custom) business day after month-end — [Pilot pricing](https://pilot.com/pricing)

Kruze — documented steps
1. Land on home; click "Get a Free Consultation" (scrolls to form) — [Kruze home](https://kruzeconsulting.com/)
2. Complete 12+ field qualifying form; "Start the Conversation" — [Kruze contact](https://kruzeconsulting.com/contact/)
3. Free consultation call (human touchpoint 1) — [Kruze pricing](https://kruzeconsulting.com/pricing/)
4. Receive tailored quote ("Contact us for a free consultation to get a detailed quote tailored to your needs") — [Kruze pricing](https://kruzeconsulting.com/pricing/)
5. Sign engagement; pay per-entity onboarding fee — [Kruze pricing](https://kruzeconsulting.com/pricing/)
6. Onboarding team sets up accounting systems, organizes financials, builds a data room, optimizes integrations, converts cash to accrual (human touchpoint 2; dedicated 15-person onboarding team) — [Kruze pricing](https://kruzeconsulting.com/pricing/); [Kruze author page](https://kruzeconsulting.com/authors/sary-hijazi/)
7. Ongoing: monthly reports plus a monthly call with the accounting manager/controller (recurring human touchpoint) — [Kruze pricing](https://kruzeconsulting.com/pricing/)

Bench — documented steps
1. Land on home; optionally view the 90-second interactive demo (no signup) — [Bench home](https://www.bench.co/)
2. Click "Get started" (scrolls to #schedule-call); enter 8 details and/or choose a time — [Bench home](https://www.bench.co/)
3. "15-minute call" (human touchpoint 1) — [Bench home](https://www.bench.co/)
4. Subscribe (monthly or annual) — [Bench pricing](https://www.bench.co/pricing)
5. Connect accounts; "Meet your bookkeeper" (human touchpoint 2) — [Bench home](https://www.bench.co/)
6. "We get to work": catch-up and reconciliation — [Bench home](https://www.bench.co/)
7. "We keep you current": monthly books; about 15 minutes/month of owner input — [Bench FAQ](https://www.bench.co/faq)

Self-serve baseline (Puzzle software)
- Software plans carry a "Try for free" CTA; done-for-you services carry "Talk to us"/"Book a demo" — [Puzzle pricing](https://puzzle.io/pricing)
- Puzzle states simple migrations "usually take about 3–5 business days" — [Puzzle /pilot-alternative](https://puzzle.io/pilot-alternative)

Summary table

| | Documented steps to first books | Mandatory human touchpoints before books | Form fields before any human contact | Published time to first books | Up-front fee |
|---|---|---|---|---|---|
| Pilot | 7 | 2 (sales call, onboarding team) | 9 | Not published (reports 10th/6th business day once live) | One month of bookkeeping |
| Kruze | 7 | 2 + monthly call | 12–14 | Not published | Per-entity onboarding fee (amount undisclosed) |
| Bench | 7 | 2 (15-min call, bookkeeper) | 8 | "set up in minutes" (vendor claim; refers to account connection) | None stated; free current-year catch-up on annual plan |
| Puzzle software (self-serve) | Unknown exact count (signup not performed) | 0 | Unknown (signup not opened) | Not verified | None for trial; $149 migration optional |

### Inferences
- The services-led journeys are structurally similar (form, call, contract, onboarding, monthly cadence); the differentiators are form length (Bench 8 < Pilot 9 < Kruze 12+) and whether a pre-call product preview exists (only Bench).
- For a fair journey comparison, Puzzle should be shown twice: self-serve software (0 human touchpoints) and its Full Service tier (sales-led, like the competitors).

### Gaps
- Puzzle's actual signup step and field count were not observed (creating accounts was out of bounds); another researcher's notes should supply this.
- Steps after form submission for all three competitors are taken from marketing descriptions, not experienced; call length for Pilot and Kruze is Unknown.

---

## 7. Market context for SWOT

### Takeaway
2025–2026 saw heavy capital and incumbent attention flow into AI accounting (two new unicorns in 2026, Intuit and Xero shipping agents, banks and spend platforms adding ledgers and close agents), while trust in unsupervised AI bookkeeping remains contested and the Bench collapse still colours buyer risk perception.

### Cited Findings

Funding and launches
- Rillet raised a $100M Series C at a $1B valuation in August 2026 (total above $200M), after a $70M Series B in August 2025 and $25M from Sequoia in May 2025 — [Fortune](https://fortune.com/2026/08/18/rillet-unicorn-1-billion-valuation-series-c-nicolas-kopp-accounting-ai/); [TechCrunch](https://techcrunch.com/2026/08/21/how-ai-accounting-startup-rillet-raised-100m-and-became-a-unicorn-in-48-hours/)
- Basis raised a $100M Series B at a $1.15B valuation in February 2026 (Accel-led) to deploy accounting agents for firms — [SiliconANGLE](https://siliconangle.com/2026/02/24/ai-accounting-startup-basis-secures-100m-1-15b-valuation-firms-adopt-agent-based-workflows/)
- Campfire (AI ERP) raised a $35M Series A led by Accel in June 2025; reported about $100M raised in total — [TechCrunch](https://techcrunch.com/2025/06/30/tiny-ai-erp-startup-campfire-is-winning-so-many-startups-from-netsuite-accel-led-a-35m-series-a); [The Next Web](https://thenextweb.com/news/rillet-100m-series-c-1bn-accounting-ai)
- Intuit introduced a "virtual team of AI agents" in QuickBooks in mid-2025, including an Accounting Agent; in November 2026 QuickBooks' home page markets "Intuit Intelligence" ("goes deeper than all-purpose AI ... patterns of 7 million businesses") — [Intuit press release](https://investors.intuit.com/news-events/press-releases/detail/1258/intuit-introduces-ground-breaking-virtual-team-of-ai-agents-to-fuel-growth-for-businesses); [QuickBooks home (observed)](https://quickbooks.intuit.com/)
- Xero announced JAX agentic features at Xerocon London (8 July 2026, including the XeroForce custom agent builder) and Xerocon US (19 August 2026) — [Xero media release](https://www.xero.com/us/media-releases/new-ai-innovations-xerocon-denver/)
- Ramp Accounting Agent (Feb 2026), Brex Accounting API (Jan 2026), Mercury Books (Sep 2026), Pilot AI Accountant and Meridian — see sections 1 and 2 — [Ramp blog](https://ramp.com/blog/accounting-agent-launch); [Brex press release](https://www.brex.com/journal/press/brex-launches-ai-native-accounting-api); [Mercury blog](https://mercury.com/blog/introducing-mercury-books)
- Puzzle itself advertises "AI Close Agents For Accounting Firms are available now" — [Puzzle customer stories](https://www.puzzle.io/customer-stories)

Consolidation
- Capital One acquired Brex for $5.15B (announced January 2026) — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/01/27/brex-announces-ai-native-accounting-api-for-erp-automation/176930/)
- Bench collapsed and was absorbed by Employer.com (December 2024), later folded into a Mainstreet grouping (August 2025) — [Bench press release](https://www.bench.co/press-release); [Journal of Cyber Policy](https://journalofcyberpolicy.com/?p=341411)

Talent
- Evidence on the accountant shortage is mixed in 2026: a Controllers Council study reports 53% of respondents with no staffing shortage and describes the shortage as segmented rather than gone; a 2026 CFO survey found 84% of senior leaders reporting a finance and accounting talent shortage — [Controllers Council](https://controllerscouncil.org/is-the-accounting-talent-shortage-becoming-permanent/); [Thomson Reuters](https://tax.thomsonreuters.com/news/senior-accountants-are-now-corporate-americas-toughest-finance-hire-new-report-says/)
- BLS-derived count: 1.45 million accountants and auditors as of May 2025 versus 1.58 million a year earlier — [CFO Dive](https://www.cfodive.com/news/is-accounting-shortage-over-its-complicated-CPA/826771/)
- Accounting enrollment at four-year institutions rose 8.9% in spring 2026, third consecutive year of growth (AICPA data) — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/08/03/beyond-the-accountant-shortage-the-skills-shortage-facing-cpa-firms/187848/)

Trust and regulatory risk
- Dext survey: 31% of accountants/bookkeepers see AI-advice-driven mistakes weekly; 33% warn of higher insolvency risk in 2026 linked to misuse of AI outputs (vendor-commissioned) — [CPA Practice Advisor](https://www.cpapracticeadvisor.com/2026/01/13/are-businesses-losing-money-by-using-chatgpt-style-tax-and-financial-advice/176233/)
- Workiva 2026 midyear survey: a quarter of corporate executives say AI-generated errors reached boards or external audiences — [Thomson Reuters](https://tax.thomsonreuters.com/news/ai-errors-reach-boardrooms-and-investors-midyear-report-finds/)
- Liability for AI errors sits with the business or professional relying on the output, not the AI developer (commentary) — [Fast Company](https://www.fastcompany.com/91623691/companies-liable-ai-errors)
- Licensing asymmetry among competitors: Kruze is a licensed CPA firm; Pilot states it "is not a public accounting firm" — [Kruze pricing](https://kruzeconsulting.com/pricing/); [Pilot home](https://pilot.com/)

Demand
- Census Business Formation Statistics: 501,609 seasonally adjusted business applications in October 2026 (down 6.0% from September's 534,947) — [US Census BFS](https://www.census.gov/econ/bfs/current/index.html)
- A private report (Registered Agents Inc.) counted nearly 2.9 million new businesses in the first five months of 2026, described as the strongest five-month start on record — [Entrepreneur](https://www.entrepreneur.com/business-news/business-formation-booming-whats-driving-the-surge)

LLM platforms entering finance
- Claude for Small Business with QuickBooks; QuickBooks and Xero inside ChatGPT and Claude (see section 4) — [Anthropic](https://www.anthropic.com/news/claude-for-small-business); [Intuit blog](https://www.intuit.com/blog/news-social/quickbooks-expands-into-claude-and-chatgpt-with-new-sales-invoicing-payroll-and-lending-features/)

### Inferences
- SWOT opportunities: high business formation; segmented accountant scarcity supporting software-plus-light-human models; displaced or wary Bench customers; founders wanting real-time numbers versus 6th–10th business-day closes.
- SWOT threats: Mercury Books at $35/month inside the bank; Pilot at $99/month AI-only; Intuit/Xero agents plus assistant connectors making the incumbent ledgers "AI-native enough"; much better-funded AI-ERP players (Rillet, Campfire) capturing startups as they scale past seed, and being preferred API partners for Brex; trust incidents with AI bookkeeping spilling over onto the whole category.
- Strength to test: Puzzle is the only option in this set combining an own ledger, self-serve entry, public software pricing and an optional human layer; weakness to test: own-ledger lock-in perception post-Bench, and services sold sales-led with unlisted Full Service pricing.

### Gaps
- Digits and Numeric 2025–2026 funding were not confirmed in this session (Numeric's $28M Series A appeared undated).
- No Carta or PitchBook 2026 data on venture-backed startup formation specifically was found; Census figures cover all US business applications.
- No US regulation specific to AI bookkeeping (IRS, state boards of accountancy, AICPA standards) was found in this session; treat regulatory risk as general liability and licensing exposure rather than a cited rule.

---

## 8. Independent review signals for Pilot, Kruze, Bench

### Takeaway
Pilot has strong G2 scores but a thin, mixed Trustpilot presence; Bench has high review volume with a polarized distribution (72% five-star, 14% one-star) and recent complaints about tax errors, billing and price rises; Kruze has almost no independent review footprint.

### Cited Findings

Pilot
- G2: 4.7/5 with 138–142 reviews (count differs between page snapshots, seen 24 Nov 2026 via search results) — [G2 Pilot](https://www.g2.com/products/Pilot/reviews)
- G2 praise: responsive support and easy-to-use software; recurring complaint: the time taken for the full monthly close — [G2 Pilot](https://g2.com/products/pilot/reviews?page=4)
- Trustpilot: TrustScore 3/5 from 15 reviews; company has not replied to negative reviews; a one-star review cites "awful customer service, price-gouging" — [Trustpilot Pilot](https://ca.trustpilot.com/review/pilot.com)

Kruze
- G2: 0 reviews ("not enough reviews ... to provide buying insight") — [G2 Kruze](https://g2.com/products/kruze-consulting/reviews)
- Google: about 4.9 from 23–24 reviews, as shown by an aggregator and by Kruze's own reviews widget (not independently confirmed) — [Trustanalytica](https://trustanalytica.org/us/ca/san-francisco/reviews/Kruze_Consulting); [Kruze reviews](https://kruzeconsulting.com/reviews)
- Praise themes (aggregator summary): startup expertise, responsiveness, cost-effectiveness — [Trustanalytica](https://trustanalytica.org/us/ca/san-francisco/reviews/Kruze_Consulting)
- Only criticism found is from a competitor: Pilot's comparison page says founder reviews indicate Kruze's process is slower (biased source) — [Pilot vs Kruze](https://pilot.com/pilot-vs-kruze-consulting)

Bench
- Trustpilot: TrustScore 4.1/5 ("Great") from 1,356 reviews; 5-star 72%, 4-star 9%, 3-star 2%, 2-star 3%, 1-star 14%; Bench replied to 77% of negative reviews, typically within 48 hours (seen 24 Nov 2026) — [Trustpilot Bench](https://www.trustpilot.com/review/bench.co)
- Recent praise (Jul–Aug 2026): responsive named bookkeepers, intuitive portal, time saved at tax season — [Trustpilot Bench](https://www.trustpilot.com/review/bench.co)
- Recent complaints: incorrect and late tax filings with penalties (19 Nov 2026); service declining as prices rise (11 Oct 2026); billing errors including charges after cancellation (29 Sep 2026) — [Trustpilot Bench](https://www.trustpilot.com/review/bench.co)
- Employer.com's own Trustpilot page carries strongly negative reviews about the December 2024 shutdown and subsequent treatment of Bench customers (individual allegations, unverified) — [Trustpilot Employer.com](https://ca.trustpilot.com/review/employer.com)
- G2 lists the product as "Bench by Employer.com" with an entry price shown as $249/month (stale versus the live $199) — [G2 compare](https://www.g2.com/compare/bench-by-employer-com-vs-bookkeeper360)
- Third parties advise former clients to have Bench-era records reviewed before relying on them for tax filings (accounting-firm source with a commercial interest) — [Acuity](https://acuity.co/bench-accounting-shuts-down/)

### Inferences
- Review evidence is not comparable across the three: Bench solicits reviews at scale (its home page advertises "1,000 five-star reviews"), Pilot has moderate B2B review volume, Kruze relies on case studies and investor referrals; a scorecard row for "independent reputation" should be marked low-confidence for Kruze.
- Common complaint across services-led players is speed/latency (Pilot close timing; Kruze "slower" per a competitor) and price escalation (Pilot, Bench) — both are openings for a real-time, transparently priced product.

### Gaps
- G2 pages returned HTTP 403 to direct fetches; G2 figures come from search-result snapshots and may lag. Bench's G2 rating and count were not obtained.
- Capterra ratings were not retrieved for any of the three.
- No Reddit threads were retrieved in this session; Reddit sentiment is Unknown.
- Trustpilot showed some inconsistent review dates on the Bench page; treat individual review dates as approximate.
