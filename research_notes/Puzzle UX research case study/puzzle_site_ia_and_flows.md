# Puzzle (puzzle.io) public site: information architecture, navigation, pricing and conversion flows

Observed 24 November 2026 as an anonymous visitor in a desktop browser pane (1440 x 900 and 375 x 812 emulation). Cookie banner answered "Opt out". No account created, no form submitted, nothing booked. Extends the home-page teardown in `D:\Klab\Construction Website\puzzle-io-teardown.md` and does not repeat its design-system or tech-stack findings.

Method notes that affect how to read the evidence:

- "Fetched HTML" means the page's server HTML was fetched and parsed (headings, alt attributes, forms, link targets). It reflects markup, not rendered visibility.
- "Live" means the page was loaded and measured in the browser (computed colours, focus, menus).
- Contrast ratios are WCAG 2.x relative-luminance ratios computed from computed `color` and the nearest opaque ancestor `background-color`. Text over photographs could not be measured this way.
- Heading and image counts exclude the `<header>`; heading lists also exclude the footer.

---

## 1. Navigation systems: header, footer, secondary navigation, search and filtering

### Takeaway
The site has a three-dropdown + three-link header, a five-column footer and a dismissible announcement bar, but no visible site search, no breadcrumbs, and the header and footer disagree about what belongs under "Product" and "Resources". Filtering exists on /blog, /integrations and /customer-stories; the 119-page /partners directory has no filter, search or pagination at all.

### Cited Findings

**Announcement bar (every page, above the header)**
- Single link: "Puzzle MCP is live: Connect your books to Claude and ChatGPT. Connect now →" → `/api-mcp`; a separate `<button aria-label="Close announcement">` dismisses it. On 375 px the copy is shortened to "Puzzle MCP is live: your books in Claude & ChatGPT →". — [Home](https://puzzle.io/)

**Header, desktop (1440 px), left to right** — [Home](https://puzzle.io/)
- Logo (accessible name "Puzzle Home Page") → `/`
- **Product** (dropdown, mega menu; 6 list items + 1 featured card)
  - Puzzle Accounting Services ("Expert Reviewed, Full Service Accounting, and Tax Services") → `/services`
  - AI Suite ("AI chat, AI cowork and AI close") → `/ai-suite`
  - API / MCP ("Build on Puzzle's agent-native architecture") → `/api-mcp`
  - Integrations ("Stripe, Mercury, Ramp, Brex, Gusto & more") → `/integrations`
  - Accrual Automation ("Prepaid expenses, fixed assets and more") → `/accrual-automation`
  - Revenue Recognition ("Cash and accrual revenue, automated") → `/revenue-recognition`
  - Featured card with illustration: Accuracy AI ("Accuracy you can audit") → `/accuracy-ai`
- **Companies** (dropdown, 2 items)
  - Puzzle for Startups ("Know your numbers every day") → `/solutions/startup`
  - Puzzle for SMBs ("Real-time, accurate books") → `/small-business`
- **Resources** (dropdown, 9 links)
  - Featured article: "Puzzle Launches AI Suite, Betting on Accountants in the Age of AI" → `/blog/puzzle-launches-ai-suite`
  - Find accounting services → `/pricing?tab=accounting`
  - Help center → `https://help.puzzle.io/en/` (opens new tab; the href carries a long hard-coded `_gl=` Google-linker tracking parameter)
  - Contact support → `https://help.puzzle.io/en/articles/12657717-how-to-contact-support`
  - Security → `/security`
  - Blog & news → `/blog`
  - Customer stories → `/customer-stories`
  - Partner rewards → `/partner-rewards`
  - Time saving calculator → `/time-savings-calculator`
- Plain links: **Accounting Partners** → `/accounting-partners`; **QuickBooks Alternative** → `/quickbooks`; **Pricing** → `/pricing`
- Actions: **Book a demo** (black button) → `https://puzzle.cal.com/puzzle-team/puzzle-introduction` (new tab); **Try for free** (violet button) → `https://app.puzzle.io/signup` (new tab); **Sign in** (text link) → `https://app.puzzle.io/login` (new tab)
- Dropdown toggles are `<div role="button" tabindex="0" aria-haspopup="menu" aria-expanded>` with Webflow `data-hover="false"`, i.e. they open on click/Enter, not hover. — [Home](https://puzzle.io/)
- The header markup also contains hidden (not rendered at 1440 px) entries that point nowhere: "Puzzle for Firms" → `#`, "Puzzle for Accountants" → `#`, a second "API / MCP" → `#`, plus "AI Field Guide for Accounting Firms" → `/ai-field-guide-for-accounting-firms` and "Invoicing" → `/invoicing`. — [Home](https://puzzle.io/)

**Header, mobile (375 px)** — [Home](https://puzzle.io/)
- Collapsed bar: announcement (375 x 42), logo, "Try for free" button (129 x 36), hamburger (32 x 32, `role=button`, `aria-label="menu"`).
- Open menu (full-width panel sliding from the right over a blurred page): accordion rows in upper case, each about 68 px tall, in this order: PRODUCT, COMPANIES, ACCOUNTING PARTNERS, QUICKBOOKS ALTERNATIVE, PRICING, RESOURCES; then a pinned footer block "Already have an account?" with "Sign in" (outline) and "Book a demo" (black). "Try for free" stays in the top bar.
- Order differs from desktop (desktop: Product, Companies, Resources, Accounting Partners, QuickBooks Alternative, Pricing).
- The tablet/mobile Resources list has 6 links, not 9: it omits the featured article, "Contact support" and "Time saving calculator".
- PRODUCT expands in place to the same 6 items with descriptions (each row about 350 x 68–94 px). The Accuracy AI featured card measured 0 x 0 in the open mobile Product list (not shown).
- `aria-expanded` on the hamburger read "true" once the menu had finished opening.
- A floating Cookiebot settings widget (round button, bottom-left) remains on screen after opting out and sits over the bottom-left corner of the open menu's "Book a demo" button.

**Footer (identical on all pages checked)** — [Home](https://puzzle.io/)
- Left block: logo, tagline ("Automated bookkeeping tasks and daily insights that amplify your financial clarity."), social icons: LinkedIn → `linkedin.com/company/puzzlefin/`, YouTube → `youtube.com/@puzzlefin`, X → `twitter.com/puzzlefin`.
- **PRODUCT** (8): Accounting Services → `/services`; AI Suite → `/ai-suite`; API / MCP → `/api-mcp`; Accrual Automation → `/accrual-automation`; Invoicing → `/invoicing`; Integrations → `/integrations`; Revenue Recognition → `/revenue-recognition`; Accuracy AI → `/accuracy-ai`
- **COMPANIES** (2): Puzzle for Startups → `/solutions/startup`; Puzzle for SMBs → `/small-business`
- **RESOURCES** (11): QuickBooks alternative → `/quickbooks`; Best QuickBooks alternatives → `/blog/best-quickbooks-alternatives-for-startups`; QuickBooks migration → `/quickbooks-migration`; Pilot alternatives → `/pilot-alternative`; Bench alternatives → `/bench-alternative`; Kruze alternatives → `/kruze-alternative`; Blog & news → `/blog`; Customer stories → `/customer-stories`; Partner rewards → `/partner-rewards`; Time saving calculator → `/time-savings-calculator`; Partners → `/partners`
- **SUPPORT** (4): Find accounting services → `/pricing?tab=accounting`; Help center → `help.puzzle.io/en/`; Contact support → help-centre article; FAQs → `/legal/faq`
- **COMPANY** (6): Pricing → `/pricing`; About Puzzle → `/about`; How it works → `/see-puzzle`; Partner with Us → `/accounting-partners`; Careers → `https://puzzle-financial-inc.breezy.hr/`; Security → `/security`
- Legal row: "Copyright © Puzzle 2026"; Privacy policy → `/legal/privacy`; Services terms and conditions → `/legal/ac-terms-of-service`; Platform terms and conditions → `/legal/terms-of-service`
- The footer link set exists twice in the markup (desktop columns plus `footer-col_dropdown` accordions for small screens).

**Header vs footer mismatches** — [Home](https://puzzle.io/)
- Invoicing is in the footer Product column but not in the visible header Product menu.
- Security sits under Resources in the header and under Company in the footer.
- "Find accounting services", "Help center" and "Contact support" sit under Resources in the header and under Support in the footer.
- Comparison pages (QuickBooks migration, Pilot/Bench/Kruze alternatives) and the Partners directory are footer-only.
- About, Careers, "How it works" and FAQs are footer-only.

**Site search**
- No search input exists in the header, footer or home page (0 `input[type=search]` / search-class elements found live). — [Home](https://puzzle.io/)
- A `/search` page exists in the sitemap (title "Search Results | Puzzle Accounting Guides & Resources") with a Webflow site-search form (`action="/search"`, placeholder "Search…") and blog category checkboxes. Its H1 is unrelated to search: "Join us in modernizing accounting for the digital age". No link to it was found in the header, footer or /blog markup. — [/search](https://puzzle.io/search)
- Legacy blog category pages carry a text "Search" input wired to a Finsweet CMS filter (filters the on-page list, not the site). — [/category/founders](https://puzzle.io/category/founders)

**Breadcrumbs**
- No element with a breadcrumb class was found on /blog, a blog post, an integration detail page, a case study, /partners or /sitemap-html. — [/blog/puzzle-launches-ai-suite](https://puzzle.io/blog/puzzle-launches-ai-suite), [/integrations/stripe](https://puzzle.io/integrations/stripe), [/case-studies/trivium](https://puzzle.io/case-studies/trivium)

**In-page tabs and jump links**
- /pricing: three tabs "Do it yourself" / "We do it for you" / "Add-ons" under the label "Choose your service level"; deep-linkable with `?tab=yourself|accounting|add-ons`. The Add-ons tab has "Jump to:" anchors ("One-off work · 6" → `#one-off-work`, "Ongoing support · 5" → `#ongoing-support`). — [/pricing](https://puzzle.io/pricing)
- Home FAQ: two tabs, "Puzzle 2.0" and "Companies". — [Home](https://puzzle.io/)
- /ai-suite: in-page anchors "Explore Chat →" (`#chat`) and "Explore Cowork →" (`#cowork`). — [/ai-suite](https://puzzle.io/ai-suite)
- Blog posts and case studies carry a Finsweet table-of-contents (`fs-toc-element`). — [/blog/puzzle-launches-ai-suite](https://puzzle.io/blog/puzzle-launches-ai-suite), [/case-studies/trivium](https://puzzle.io/case-studies/trivium)

**Filtering on listing pages**

| Page | Filter controls found in markup | Search box | Pagination / load |
|---|---|---|---|
| [/blog](https://puzzle.io/blog) | 12 category checkboxes: Founders, Startup Accounting, Onboarding, Taxes, Customer Stories, Partner Updates, Product Updates, Fundraising Tips, Startup Accounting (listed twice), Puzzle Guides, Company Dispatch, In the News | none in the filter form | "load more" (`fs-list-load=more`); underlying Webflow pagination `?9f7cc2da_page=2`; an empty-state element exists |
| [/integrations](https://puzzle.io/integrations) | 6 category radios: Banking, Cards & Expenses, Revenue, Payroll & HR, Planning & Analytics, Other Tools; a "clear" control | "Search integrations..." (filters on name and category) | none; 14 items |
| [/customer-stories](https://puzzle.io/customer-stories) | 2 type checkboxes: Accounting Firm, Startup | "Search" text input (all fields) | "load more"; 21 stories in the collection |
| [/partners](https://puzzle.io/partners) | none | none | none; 100 cards rendered in one list, alphabetical |
| [/search](https://puzzle.io/search) | blog category checkboxes | site search field | not observed |

- /blog also has a hero carousel (5 posts) and a customer-stories carousel (21 items). — [/blog](https://puzzle.io/blog)
- /integrations has a second form, "suggest an integration" (email + suggestion, both required). — [/integrations](https://puzzle.io/integrations)
- Integration detail pages use a different category vocabulary from the /integrations index: All, Banking & Credit Cards, Payroll providers, Invoicing & Payment Processors, Financial Planning and Analysis, Financial Consolidation and Reporting. — [/integrations/stripe](https://puzzle.io/integrations/stripe)
- The 12 category pages (`/category/*`) use a separate, older template (H1 "Welcome to the Puzzle Blog", title "Latest Accounting Insights and Tips | Puzzle.io") and link to each other as a category list. — [/category/founders](https://puzzle.io/category/founders)

### Inferences
- Two generations of blog/listing templates coexist (Finsweet `fs-list-*` on new pages, `fs-cmsfilter-*` on /search and /category pages), which explains the inconsistent filter vocabularies.
- A visitor looking for a specific partner firm or investor perk on /partners must scroll or use browser find; 100+ cards with no filter is the weakest listing on the site.
- The site search page looks like a leftover: it is indexed but not linked from the navigation checked.

### Gaps
- Whether /blog links to /search or to /category pages from its rendered UI was not confirmed (no `/category/` or `/search` hrefs were found in /blog markup).
- Filter behaviour (result counts, empty state copy, URL persistence) was read from markup only; filters were not operated.
- Only 100 partner cards were rendered against 119 `/partners/*` URLs in the sitemap; the reason for the difference is unknown (possible Webflow 100-item list limit).

---

## 2. Page hierarchy from sitemap.xml, orphan pages, label/title mismatches

### Takeaway
The sitemap lists 509 URLs, about 440 of them CMS-generated. Roughly half of the 52 top-level pages (campaign, comparison, lead-magnet and legacy pages, plus the main accounting-firm page) are not reachable from the header or footer, and several navigation labels do not match the page they open.

### Cited Findings

**Tree (grouped; counts from the sitemap)** — [sitemap.xml](https://puzzle.io/sitemap.xml)

```
/  (home)
├─ Product
│  ├─ /services            ├─ /ai-suite        ├─ /api-mcp
│  ├─ /integrations ── /integrations/{bill-com, brex, causal, central, deel, gusto, joiin,
│  │                                  meow, mercury, myrunwayhealth, ramp, rippling, runway, stripe} (14)
│  ├─ /accrual-automation  ├─ /revenue-recognition  ├─ /accuracy-ai
│  ├─ /invoicing           ├─ /ai-close [orphan]    └─ /api [orphan, older API page]
├─ Audiences
│  ├─ /solutions/startup   ├─ /small-business
│  ├─ /solutions/formation [orphan]   ├─ /scale-up [orphan]
│  ├─ /for-accounting-firms [not in header/footer; reached from home body via /for-accountants redirect]
│  └─ /accounting-partners (partner-firm waitlist)   └─ /partner [orphan, older partner-program form]
├─ Comparison / SEO
│  ├─ /quickbooks   ├─ /quickbooks-migration
│  ├─ /pilot-alternative   ├─ /bench-alternative   ├─ /kruze-alternative
│  ├─ /xero-alternative [orphan]   ├─ /digits-alternative [orphan]
│  └─ /best-accounting-software-mcp-server, /connect-claude-to-accounting-software,
│     /connect-chatgpt-to-accounting-software [orphans]
├─ Pricing & conversion
│  ├─ /pricing   ├─ /see-puzzle   ├─ /book-a-demo [orphan]   └─ /offer-50 [orphan]
├─ Proof
│  ├─ /customer-stories ── /case-studies/* (21)
│  └─ /testimonials [orphan]
├─ Resources
│  ├─ /blog ── /blog/* (257), /category/* (12), /author/* (16)
│  ├─ /partners ── /partners/* (119: investor/accelerator perks and accounting firms)
│  ├─ /partner-rewards   ├─ /time-savings-calculator
│  ├─ /101-for-founders [orphan] ── /101-for-founders/* (5)
│  ├─ /resource-guide/* (5; no index page in sitemap)
│  ├─ /the-founders-guide-to-fundraising, /the-founders-guide-to-board-prep [orphans]
│  ├─ /roi, /ai-accounting-quiz, /accounting-ai-playbook, /accounting-firm-ai-playbook,
│  │  /founders-due-diligence-test, /next-generation-firm, /level-up-your-firm,
│  │  /ai-field-guide-for-accounting-firms [orphans from visible nav]
│  └─ /start-strong-2026 ── /start-strong-2026/finfuego [orphans]
├─ Company
│  ├─ /about   ├─ /security
│  └─ /legal/{terms-of-service, privacy, ac-terms-of-service, faq, agreement[orphan]}
└─ Utility
   ├─ /search [orphan]   └─ /sitemap-html [orphan]
```

**Orphans (in sitemap, not linked from the visible header at 1440 px or from the footer)** — link sets from [Home](https://puzzle.io/), URL list from [sitemap.xml](https://puzzle.io/sitemap.xml)
- `/for-accounting-firms`, `/ai-close`, `/api`, `/partner`, `/book-a-demo`, `/scale-up`, `/solutions/formation`, `/testimonials`, `/search`, `/sitemap-html`, `/offer-50`, `/roi`, `/ai-accounting-quiz`, `/accounting-ai-playbook`, `/accounting-firm-ai-playbook`, `/next-generation-firm`, `/level-up-your-firm`, `/founders-due-diligence-test`, `/ai-field-guide-for-accounting-firms` (present only in a hidden header variant), `/xero-alternative`, `/digits-alternative`, `/best-accounting-software-mcp-server`, `/connect-claude-to-accounting-software`, `/connect-chatgpt-to-accounting-software`, `/101-for-founders`, `/the-founders-guide-to-fundraising`, `/the-founders-guide-to-board-prep`, `/start-strong-2026`, `/legal/agreement`.
- All orphan pages spot-checked returned HTTP 200 with the full site header (62–63 header links), so they are live pages, not redirects. — e.g. [/offer-50](https://puzzle.io/offer-50), [/roi](https://puzzle.io/roi), [/xero-alternative](https://puzzle.io/xero-alternative)
- Some orphans are linked from page bodies: home → "Explore Puzzle for accountants" → `/for-accountants`, which redirects to `/for-accounting-firms`; /see-puzzle → `/demo-library`. — [Home](https://puzzle.io/), [/see-puzzle](https://puzzle.io/see-puzzle)

**Reachable but not in the sitemap**
- `/for-accountants` (redirects to `/for-accounting-firms`). — [/for-accountants](https://puzzle.io/for-accountants)
- `/demo-library` (HTTP 200, `meta robots: noindex`, H1 "See Puzzle in action. Built for accuracy."). — [/demo-library](https://puzzle.io/demo-library)

**Duplicate / overlapping pages for the same intent**
- Demo booking: header "Book a demo" goes to cal.com; `/book-a-demo` is a separate on-site page embedding two HubSpot Meetings iframes (`meetings.hubspot.com/alexey2/onboarding-puzzle-walkthrough`, `meetings.hubspot.com/puzzle-accounting/accounting-intro`). — [/book-a-demo](https://puzzle.io/book-a-demo)
- Partner sign-up: `/accounting-partners` (waitlist form: Firm name, Contact name, Email, Number of clients, How did you hear about us) and `/partner` (older "Become a Puzzle Partner." form: first name, last name, email, company name, company website, number of clients, description). — [/accounting-partners](https://puzzle.io/accounting-partners), [/partner](https://puzzle.io/partner)
- API: `/api-mcp` (current, in nav) and `/api` (older, H1 "Transform your product with real-time AI-powered accounting inside", has a name + email form). — [/api-mcp](https://puzzle.io/api-mcp), [/api](https://puzzle.io/api)
- Accounting firms: `/for-accounting-firms` (software for firms) vs `/accounting-partners` (firms delivering Puzzle services) vs `/partners` (directory) vs `/partner-rewards` (perks) vs `/partner` (legacy). — URLs as listed
- Proof: `/customer-stories` vs `/testimonials`. — [/testimonials](https://puzzle.io/testimonials)
- Careers: footer → `puzzle-financial-inc.breezy.hr`; /about "See Open Roles" → `jobs.ashbyhq.com/puzzle.io`. — [Home](https://puzzle.io/), [/about](https://puzzle.io/about)

**Nav label vs destination title / H1**

| Nav label (where) | Target | `<title>` | H1 |
|---|---|---|---|
| Partners (footer) | /partners | "Puzzle AI-Native Accounting Platform Integrations & Partners" | "What tools integrate with Puzzle's AI-native accounting software?" (page is a directory of investors, accelerators and accounting firms; intro talks about integrations) |
| Accounting Partners (header) / Partner with Us (footer) | /accounting-partners | "Become a Puzzle Accounting Partner" | "Deliver modern accounting, backed by Puzzle." |
| How it works (footer) / See Puzzle in action (page CTAs) / See the platform (home) | /see-puzzle | "See How Puzzle works" | "See How Puzzle works" |
| Find accounting services (header + footer) | /pricing?tab=accounting | "Puzzle Pricing - Accounting Software & Services for Startups" | "Run the books yourself, or hand them to an accountant." |
| Puzzle Accounting Services (header) / Accounting Services (footer) / Explore services (home) | /services | "Bookkeeping & Accounting Services for Startups \| Puzzle" | "Bookkeeping, Accounting & Tax Services for Startups" |
| QuickBooks Alternative (header) / QuickBooks alternative (footer) | /quickbooks | "AI-Native QuickBooks Alternative for Startups \| Puzzle" | "The AI-native QuickBooks alternative for startups" |
| Pilot alternatives (footer) | /pilot-alternative | "Pilot alternatives for startups (2026) \| Puzzle" | "Best Pilot alternatives for startups (2026)" |
| FAQs (footer Support) | /legal/faq | "Accounting Solutions For Startups: FAQs" | "FAQ" (lives under /legal/) |
| Puzzle for SMBs | /small-business | "AI Accounting Software for Small Businesses \| Puzzle" | "Finally, small business books you can actually trust." (URL not under /solutions/ although Startups is) |
| Customer stories | /customer-stories | "Customer Stories" | "Customer Stories" (detail pages live under /case-studies/) |
| AI Suite | /ai-suite | "AI Bookkeeping & AI Accounting Agents \| Puzzle AI Suite" | "PUZZLE AI SUITE" (the eyebrow label) |

Sources: each target URL above, fetched HTML.

- `/sitemap-html` is a human-readable sitemap (H1 "Sitemap Puzzle.io", 9 H2 groups) that is not linked from the footer. — [/sitemap-html](https://puzzle.io/sitemap-html)

### Inferences
- URL structure is flat and inconsistent: only two pages use `/solutions/`, audiences otherwise sit at the root; listing and detail slugs differ (`/customer-stories` → `/case-studies/*`, `/blog` → `/category/*`, `/author/*`).
- The word "partner" covers at least four different things (integration partners, investor perk partners, accounting firms delivering services, referral rewards), which is the most ambiguous label family on the site.
- The accounting-firm audience has lost its header slot: the hidden "Puzzle for Firms" / "Puzzle for Accountants" entries point to `#`, and the live page is reachable only from the home body and from /accounting-partners-adjacent content.

### Gaps
- Orphan status was determined against the header (visible at 1440 px) and footer only; in-body cross-links were sampled, not crawled, so some "orphans" may be linked from blog posts or other pages.
- The 257 blog posts, 119 partner pages and 21 case studies were not individually opened.

---

## 3. /pricing: plans, prices, limits, billing, services presentation, CTAs, inconsistencies

### Takeaway
/pricing is a three-tab page that opens by default on the services tab ("We do it for you"), so the $30–$360 software plans are hidden behind a tab click. There is no feature-comparison table; plans are four cumulative checklist cards. Services are priced as software + service bundles on /pricing but as service-only "platform cost not included" prices on the home page and /services, so the same offer appears as $99 and $171.

### Cited Findings

**Page structure** — [/pricing](https://puzzle.io/pricing)
- Eyebrow "NOW WITH FULL-SERVICE ACCOUNTING"; H1 "Run the books yourself, or hand them to an accountant."; intro paragraph; label "Choose your service level"; tabs; then a "10,000+ companies trust Puzzle." strip, three value cards (Always current / Built for startups / Investor-ready, always), a final CTA band ("Ready to see your finances in real-time?" with Book a demo + Chat with an expert), and a 5-question FAQ.
- Default tab: the tab component's `data-current` is "Tab 2" and an inline script comments "Without ?tab= the page opens on 'We do it for you' by default". Confirmed live: on a plain `/pricing` load "We do it for you" was selected.
- No `<table>` exists on the page and no side-by-side feature matrix was found in any tab.
- The only "Try for free" on the services tab view is the header button; body CTAs there are "Talk to us" and "Book a demo".

**Tab 1, "Do it yourself" (Software only: "You close the books")** — [/pricing?tab=yourself](https://puzzle.io/pricing?tab=yourself)
- Billing toggle: "Monthly" / "Yearly · (12 months for the price of 10)". Yearly changes the unit text to "/mo, billed annually".

| Plan | Tagline | Monthly | Yearly (per month) | AI credits | Seats | Listed features |
|---|---|---|---|---|---|---|
| Starter | "Your first books" | $30 | $25 | 25 lifetime AI credits | 1 | 85–90% of transactions categorized automatically; auto-drafted financial statements; cash & accrual books; unlimited connections; 1-click tax report; CPA-approved chart of accounts templates |
| Core | "Your QuickBooks replacement" | $72 | $60 | 25 lifetime AI credits | 5 | Everything in Starter, plus: insights (cash, burn, runway, margin); spend tracking; revenue tracking; variance analysis; multi-entity (via integration); advanced reporting; custom chart of accounts |
| Complete ("Most popular") | "Your business upgrade" | $120 | $100 | 100 AI credits / month | Unlimited | Everything in Core, plus: AI accuracy review; AI reconciliations; AI insights and analysis; enhanced categorization; categorize from your inbox; classes, departments and projects; revenue recognition; priority support; integrates with Stripe, Ramp, Mercury, Brex & more |
| Scale | "High volume accounting" | $360 | $300 | 300 AI credits / month | Unlimited | Everything in Complete, plus: higher-volume accounting; subledgers; no transaction limits; no integration limits; backup and restore; priority support; dedicated onboarding and support |

- Every plan card says "AI Suite Included" with Chat / Cowork / Close and has one CTA, "Try for free" → `https://app.puzzle.io/signup`.
- Yearly prices are in `data-pz-yearly` attributes and in the page's structured data ("Billed annually (monthly equivalent)").
- No free plan, no trial length and no credit-card statement appear in the plan cards.
- Closing block in the tab: "Not sure which side you're on?" with "Book a demo" (cal.com) and "Talk to us" (`start-chat.com/slack/puzzle/rDUtIN`).

**Tab 2, "We do it for you" (Software + Service)** — [/pricing](https://puzzle.io/pricing)
- Statement: accounting services "run on top of your Puzzle subscription".
- Step 1, plan selector: "Core — $72/Mo" or "Complete — $120/Mo". Note under it: "Core is only available for Up to $10K / mo in expenses."
- Step 2, "Monthly expenses" range slider with six stops: Up to $10K, $10K–$50K, $50K–$100K, $100K–$150K, $150K–$200K, $200K+.
- Result card (one price, "/mo", "Includes software + service"), computed by inline script:

| Monthly expenses | Plan | Service tier | Price shown |
|---|---|---|---|
| Up to $10K | Core | Expert Reviewed | $171 |
| Up to $10K | Complete | Expert Reviewed | $219 |
| $10K–$50K | Complete (forced) | Full Service | $619 |
| $50K–$100K | Complete | Full Service | $819 |
| $100K–$150K | Complete | Full Service | $919 |
| $150K–$200K | Complete | Full Service | $1,019 |
| $200K+ | Complete | Full Service | Custom |

  (Prices for tiers above the first were read from the page's inline pricing script, not by moving the slider. The script's tier table also holds "$619" for the "Up to $10K" row, which the Expert Reviewed logic overrides.)
- Moving the slider above $10K switches the plan to Complete and, per a code comment, it stays on Complete when moving back.
- Expert Reviewed service: books closed every month; transactions reviewed and corrected; bank and card reconciliations checked; up to three bookkeeping questions per month.
- Expert Reviewed eligibility (all required): up to $10K monthly expenses; one entity and one accounting basis; no payroll processing, AP/AR or inventory; bank and card feeds connected and reconciling; able to answer bookkeeping questions within a few business days.
- Full Service: full monthly close; categorization and reconciliations; accruals and prepaids; financial statements; named bookkeeper; unlimited bookkeeping questions by email; month-end summary.
- Result-card CTAs: "Talk to us" (start-chat/Slack link) and "Book a demo" (cal.com). There is no self-serve purchase or sign-up CTA for services.

**Tab 3, "Add-ons"** ("Available with an active Puzzle subscription") — [/pricing?tab=add-ons](https://puzzle.io/pricing?tab=add-ons)
- One-off work (jump link says "6"): Migration $149 per system; R&D study 1.5% of QRE (example: $500,000 of R&D spend costs $7,500); Catch-up bookkeeping from $300 per month of books (example: eleven months = $3,300); Tax filing from $1,250 per year plus $250 per state; Budget & operating plan from $3,500; Fundraise readiness from $7,500.
- Ongoing support (jump link says "5"): Fractional CFO from $2,400/month (8 hours included); Controller $2,000/month (8 hours included); 13-week cash flow forecast from $299/month; Payroll & people ops from $49 per employee per month (Full HR $99; 5-employee minimum = $245 or $495/month); Sales tax $149 per state per month (3 states = $447).
- Disclaimer: CFO Services is a product offering; Puzzle does not provide full-time or part-time corporate officers.
- Every add-on card's CTA is the same "Book a demo →" cal.com link (11 identical links), plus a closing "Book a demo" / "Talk to us" pair.

**FAQ (5 questions)** — [/pricing](https://puzzle.io/pricing)
- Difference between Expert Reviewed and Full Service; whether services can be bought without a subscription (answer: no); upgrading later (Core → Complete or Scale any time); what the Core / Complete selector changes ("The selector sets your software; the expense slider sets your service"); what add-ons exist.

**Inconsistent or confusing information**
- Same service, two prices: home says "Services from $99/mo per entity excluding the platform fee" and /services says "$99/mo per entity for up to $10K in monthly expenses. Platform cost not included." and "From $499/mo per entity ... Platform cost not included."; /pricing shows only bundled totals ($171, $219, $619+). The arithmetic matches ($72 + $99 = $171; $120 + $99 = $219; $120 + $499 = $619) but neither page shows the breakdown. — [Home](https://puzzle.io/), [/services](https://puzzle.io/services), [/pricing](https://puzzle.io/pricing)
- "per entity" appears on home, /services and /quickbooks but not in the /pricing result card. — same sources, [/quickbooks](https://puzzle.io/quickbooks)
- Migration price: /solutions/startup and /small-business say "Free migrations with 100% data accuracy" and list "White-glove migration"; /pricing, /quickbooks, /quickbooks-migration and /for-accounting-firms say $149 per system (waived with catch-up bookkeeping or Full Service). — [/solutions/startup](https://puzzle.io/solutions/startup), [/small-business](https://puzzle.io/small-business), [/quickbooks-migration](https://puzzle.io/quickbooks-migration)
- Migration wording inside /pricing: the Core "includes" list says "Self-guided QuickBooks migration"; the add-on card says "$149 per system" for QuickBooks, Xero or another supported system; the FAQ says "$149 one-time QuickBooks migration". — [/pricing](https://puzzle.io/pricing)
- Add-ons FAQ lists four add-ons (Migration, R&D study, Catch-up, Tax prep) while the tab shows eleven. — [/pricing](https://puzzle.io/pricing)
- FAQ answer for "Expert Reviewed vs Full Service" runs the two definitions together without naming which is which. — [/pricing](https://puzzle.io/pricing)
- Trial: home trust line says "14-day free trial"; the header and plan cards say "Try for free"; audience pages say "Start free trial"; /security says "Get started for free"; /pricing plan cards state no trial length. — [Home](https://puzzle.io/), [/pricing](https://puzzle.io/pricing), [/security](https://puzzle.io/security)
- "AI credits": Starter and Core get "25 lifetime AI credits", Complete "100 AI credits / month"; what a credit buys is not explained on the page. — [/pricing](https://puzzle.io/pricing)
- Home's four "How much help do you want?" cards all link to plain `/pricing`, which opens on the services tab even for card 01 ("I mostly want to do it myself"). — [Home](https://puzzle.io/)
- /services add-on links go to `/pricing?tab=add-ons` with labels such as "Learn about migration", "Get caught up", "Explore R&D studies", "Explore tax filing" (only the last carries an anchor, `#tax-filing`). — [/services](https://puzzle.io/services)
- The H1 on /pricing has a missing space in the fetched markup ("hand" + line break + "them"), read as "handthem" by text extraction. — [/pricing](https://puzzle.io/pricing)

### Inferences
- Defaulting to the services tab signals that the company is pushing services (higher revenue per customer) over self-serve software; a self-serve visitor arriving from the header "Pricing" link sees a $171 price and "Talk to us" before seeing the $30 plan.
- With no comparison table, differences such as transaction or integration limits on lower plans can only be inferred from Scale's "No transaction limits / No integration limits" (the limits themselves are not stated).
- Services cannot be bought online; every services and add-on path ends in a sales conversation.

### Gaps
- The yearly toggle and the slider were not operated live; yearly prices and tier prices come from DOM attributes, structured data and the inline script.
- Transaction/integration limits for Starter, Core and Complete: not stated on the page.
- Whether a credit card is required for the trial: not stated on any page checked.

---

## 4. What each key page does: section order, primary CTA, proof

### Takeaway
Product and audience pages share one skeleton (hero with the same CTA trio → "10,000+ companies trust Puzzle" strip → feature sections → proof → final CTA → FAQ) but the CTA trio changes wording and order from page to page, and "Try for free" is absent from the hero of the home page, /ai-suite, /services and /quickbooks-migration.

### Cited Findings

Section order is from headings in fetched HTML; CTAs listed in DOM order.

| Page | H1 | Section order (H2 level) | Hero CTAs (in order) | Proof used |
|---|---|---|---|---|
| [/ai-suite](https://puzzle.io/ai-suite) | "PUZZLE AI SUITE" (eyebrow is the H1) | Two ways to work with your numbers (Chat / Cowork cards) → 01 Chat → 02 Cowork → AI and ledger work together → "AI is more useful when your books are already working" (3 cards) → "Built for companies like yours" (Ternwheel, VibeGrade, Moio) → testimonial quote → "Want a human in the loop?" (→ `/pricing?tab=accounting`) → 10,000+ strip → final CTA → FAQs | Book a demo; See Puzzle in action; Chat with an expert | 3 customer stats (8 hours saved weekly; 7 hours saved monthly; 50% faster reconciliation with Mercury); quote; 10,000+ |
| [/services](https://puzzle.io/services) | "Bookkeeping, Accounting & Tax Services for Startups" | Two service cards (Full Service, Expert Reviewed) → "Powered by Puzzle. Backed by people." → occasional work (Migration, Catch-up, R&D, Tax; each links to `/pricing?tab=add-ons`) → "Build the accounting setup..." (Talk with an expert) → Why Puzzle services (3 cards) → "What's happening right now?" (5 situation cards) → 10,000+ strip → final CTA → FAQs | Book a demo; See Puzzle in action; Chat with an expert | Prices ($499 / $99 per entity, platform not included); 10,000+; no customer quotes found |
| [/api-mcp](https://puzzle.io/api-mcp) | "Puzzle API & MCP" | "One ledger. Two ways in." → stats (10,000+, $50B+) → 10,000+ strip → Connect to Claude and ChatGPT (3 steps of control, example prompts, 4 setup steps, server URL) → Build with the API → What partners are building (VentureBeat feature; Central, Ramp, Brex case studies) → FAQs → final CTA | Connect Claude (help-centre article); Request API Access (`mailto:api@puzzle.io`) | 10,000+; $50B+; three partner case studies; press mention |
| [/solutions/startup](https://puzzle.io/solutions/startup) | "Finally, startup books you can actually trust." | 10,000+ strip → Meet AI Accounting Suite (Chat, Cowork) → See how it works → pains (4) → benefits (4) → What Puzzle does for startups (6) → "Startups trust Puzzle" → stage cards (Pre-Seed, Seed, Series A–B) → resources (4; "See more startup resources" → `#`) → final CTA | Book a demo; Chat with an expert; Start free trial | 10,000+; "$15K saved" quote; up to 50% faster close; "Free migrations with 100% data accuracy" |
| [/small-business](https://puzzle.io/small-business) | "Finally, small business books you can actually trust." | Same template as startup: 10,000+ → AI Suite → how it works → "Built for how real businesses operate" → industries → quote → pains (3) → benefits (4; "Get started now") → What Puzzle does for SMBs (4) → final CTA | Book a demo; Chat with an expert; Start free trial | 10,000+; founder quote; "Free migrations" claim |
| [/for-accounting-firms](https://puzzle.io/for-accounting-firms) | "Stop Letting Manual Bookkeeping Limit Your Growth." | Hero with YouTube embed → "Trusted by forward-thinking accounting firms" → How firms scale (4) → "Accountants are the architects. AI is the engine." → Everything your firm needs (6) → Meet AI Close → templates (video) → "Real firms, real results" → four stat blocks marked up as H2 (98%, 25%, 50%, 96%) → FAQs → final CTA | Book a demo (a different calendar: `puzzle.cal.com/accounting-partners/puzzle-introduc…`); Chat with an expert | Firm logos; Accountalent, Burkland, Trivium stories; "7,000+ companies and firms" in the closing line |
| [/accounting-partners](https://puzzle.io/accounting-partners) | "Deliver modern accounting, backed by Puzzle." | How it works (3 steps) → services you'll deliver (Expert Reviewed, Full service, Catch-up) → Why partner → FAQs → waitlist form | Join the waitlist (`#waitlist`) | None observed beyond programme description |
| [/quickbooks](https://puzzle.io/quickbooks) | "The AI-native QuickBooks alternative for startups" | 10,000+ → Why teams look for an alternative (3 quotes) → Puzzle vs QuickBooks Online comparison (Core feature / QuickBooks reality / Puzzle platform) → cost comparison → switching (migration $149, bookkeeping, setup) → "Those who switched" → how switching works → fit / not-fit lists → FAQ → final CTA | Book a demo; Chat with an expert; Start free trial | Price comparison with QuickBooks plans ($38 / $140 / $340 vs $30 / $72 / $120); 85–90%; 12,000+ banks; switcher testimonials |
| [/quickbooks-migration](https://puzzle.io/quickbooks-migration) | "Migrate from QuickBooks to Puzzle" | 10,000+ → question-style H2s (import history; QBO steps; Desktop steps; duration and cost; year-end vs mid-year; clean up first; post-go-live checks; cancelling QuickBooks) → signs you have outgrown QuickBooks → at-a-glance comparison → Trivium story → FAQ → related reading → final CTA | Book a demo; See Puzzle in action; Chat with an expert | Timelines (3–5 / 5–7 business days), $149 per system, Trivium case |
| [/security](https://puzzle.io/security) | "Data security and privacy are our highest priority" | Protection / Privacy / Confidentiality → "Our security works for you" → partners → security research → final CTA | none in hero; final: Book a demo; Get started for free | Partner logos (details not read) |
| [/about](https://puzzle.io/about) | "The Future of Accounting is Exciting" | The Creation Story → Accounting Has a Bright Future → Our Values → careers | none; final: See Open Roles (Ashby) | Not observed |
| [/customer-stories](https://puzzle.io/customer-stories) | "Customer Stories" | Featured stories → filterable list (type + search, load more) → carousel | Not observed | 21 case studies; headline metrics in titles (e.g. 81% of reconciliations, 25% faster close) |
| [/integrations](https://puzzle.io/integrations) | "Puzzle Integrations: Saving You Time Through Automation" | Intro → filter + search → 14 integration cards → stats (85–90%, 99.99%) → suggest-an-integration form | Not observed | 10,000+; 85–90%; 99.99% |
| [/see-puzzle](https://puzzle.io/see-puzzle) | "See How Puzzle works" | Three choices: personalised demo (Book a demo / Chat with an expert) → sandbox ("Open the sandbox" → `demo.puzzle.io/demo`) → product videos ("Browse the Demo Library" → `/demo-library`) → 10,000+ → switcher testimonials → final CTA | "Back to Puzzle" link (`#`) at the top | Testimonials |

- Final-CTA variants seen: "Ready to stop thinking about accounting?" (startup, api-mcp), "Ready to make the switch?" (quickbooks pages), "Your books already have the answers. Now you can just ask." (ai-suite), "Accurate books. AI Speed. Starting Now." (firms). — URLs in the table
- /for-accounting-firms' two "Book a demo" buttons go to two different cal.com destinations (a team event in the hero, a `puzzle.cal.com/forms/...` routing form in the final CTA). — [/for-accounting-firms](https://puzzle.io/for-accounting-firms)

### Inferences
- The primary CTA on almost every page is "Book a demo" (first in order, black fill); self-serve sign-up is tertiary or missing in heroes, consistent with the services-first pricing default.
- /quickbooks and /quickbooks-migration are written for search and AI answer engines (question-phrased H2s, FAQ, comparison tables), unlike the benefit-led product pages.
- /accounting-partners is the only key page whose conversion is an on-page form rather than cal.com or app sign-up.

### Gaps
- Visual layout (columns, imagery, which CTA is visually dominant) was not inspected for these subpages; only DOM order was read.
- /security, /about, /customer-stories and /integrations body copy and proof details were not read in full.
- FAQ contents on subpages were not extracted.

---

## 5. Conversion paths from the home page

### Takeaway
All four conversions are one click from the header, but each leaves puzzle.io for a different domain in a new tab (auth.puzzle.io, puzzle.cal.com, start-chat.com → Slack), each with a different visual style. Self-serve sign-up asks for three fields; booking a demo needs a slot plus nine required fields.

### Cited Findings

**Try for free**
- Home entry points: header button (every page) and one body link; the hero does not contain it (hero CTAs are "Book a demo", "See Puzzle in action", "Chat with an expert"). — [Home](https://puzzle.io/)
- 1 click → `https://app.puzzle.io/signup` (new tab) → redirects to `https://auth.puzzle.io/u/signup/identifier` (an Auth0-style universal-login URL pattern). — [auth.puzzle.io sign-up](https://auth.puzzle.io/u/signup/identifier)
- First screen (dark theme, logo top-left, centred card): H1 "Get started with Puzzle"; sub-line "Automate your bookkeeping in minutes."; fields First name (optional), Last name (optional), Email address * (required); green button "Get started with Puzzle"; legal line "By signing up you agree to" Platform T&C (`/legal/terms-of-service`), Services T&C (`/legal/ac-terms-of-service`) and Privacy Policy; "Already have an account? Log in"; "OR"; "Sign up with Google"; "Sign up with Rippling-sso".
- No password field on the first screen; no mention of trial length, plan, price or credit card; page `<title>` is empty.

**Sign in**
- 1 click (header text link; on mobile inside the menu under "Already have an account?") → `https://app.puzzle.io/login` → `https://auth.puzzle.io/u/login/identifier`. — [auth.puzzle.io login](https://auth.puzzle.io/u/login/identifier)
- First screen: heading "Log in"; one visible field labelled "me@company.com *"; "Can't log in to your account?" (password reset link); "Log in" button; "Don't have an account? Sign up"; "OR"; "Continue with a passkey"; "Log in with Google"; "Log in with Rippling-sso". Page `<title>` empty.
- The site says "Sign in"; the auth screens say "Log in".

**Book a demo**
- Home entry points: header button, hero button, and at least two more in the body (4 cal.com links on the home page outside the header). — [Home](https://puzzle.io/)
- 1 click → `https://puzzle.cal.com/puzzle-team/puzzle-introduction` (new tab, dark theme). — [cal.com booking page](https://puzzle.cal.com/puzzle-team/puzzle-introduction)
- Step 1 (calendar): "Sales Team", event "Puzzle | Introduction", 30 minutes, Google Meet, timezone auto-detected; description lists what the session covers (learn about the business, platform walkthrough, discuss a trial "if applicable"); month calendar and time slots; a "Don't want to wait? Connect now" prompt.
- Step 2 (after choosing a slot; viewed, not submitted): First name *, Last name, Email address *, Company name *, "Banks, Cards, and Payment Providers" * (checkboxes: Mercury, Ramp, Brex, "Chase, Wells, Amex", Community Bank or Credit Union, Stripe, Bill.com, None), Payroll Provider *, Current Accounting Solution *, Company Domain * (placeholder "e.g. acme.com"), Phone number * (with SMS-consent text), "What would you like to discuss?" *, Add guests; buttons Back / Confirm; note that Cal.com processes the details. Nine required inputs.
- Total: 1 click to reach the calendar, then date, time, form, Confirm (about 4 further steps).
- A second, unlinked demo page exists at `/book-a-demo` using HubSpot Meetings embeds. — [/book-a-demo](https://puzzle.io/book-a-demo)

**Chat with an expert**
- Home entry points: hero text link and two more in the body → `https://start-chat.com/slack/puzzle/uixINU?UID=…` (third-party domain). Other pages use different link IDs (`Qb95vv`, `F30kvv`, `qaiSnV`, `rUAmv6`, `11oo7T`, `rDUtIN`). — [Home](https://puzzle.io/), [/pricing](https://puzzle.io/pricing)
- Opening the link in this browser redirected to `app.slack.com/client/…` (a Slack workspace view), i.e. the "chat" is a Slack-based channel, not an on-site chat widget. The page was left immediately without interaction. — [start-chat link](https://start-chat.com/slack/puzzle/uixINU)
- Same destination, different labels: "Chat with an expert" (most pages), "Talk to us" (/pricing), "Talk with an expert" (/services).

**Other conversion endpoints observed**
- "See Puzzle in action" / "How it works" / "See the platform" → `/see-puzzle`, which offers demo, sandbox (`demo.puzzle.io/demo`) or video library. — [/see-puzzle](https://puzzle.io/see-puzzle)
- Partner waitlist form on /accounting-partners (5 fields). — [/accounting-partners](https://puzzle.io/accounting-partners)
- "Request API Access" is a `mailto:api@puzzle.io` link. — [/api-mcp](https://puzzle.io/api-mcp)
- Newsletter-style email capture on blog posts ("Work email address"). — [/blog/puzzle-launches-ai-suite](https://puzzle.io/blog/puzzle-launches-ai-suite)

### Inferences
- The light, warm marketing site hands off to dark-themed auth and booking screens on other hosts; there is no visual continuity or "back to site" control observed on those screens.
- The demo form doubles as sales qualification (banks, payroll provider, current accounting tool, domain, phone), which is heavy for a first call and makes "Book a demo" a much higher-effort path than "Try for free", even though it is the visually primary CTA.
- For a visitor without Slack, the "Chat with an expert" experience is unknown but is likely to involve a Slack sign-in or email hand-off rather than instant chat.

### Gaps
- What an anonymous visitor with no Slack session sees at start-chat.com: not observed (the browser used had an existing Slack session and was redirected into Slack; no action was taken there).
- Sign-up steps after the first screen (password, verification, onboarding questions, payment): not observed by design.
- Whether "Connect now" on the cal.com page starts an instant call: not tested.

---

## 6. Observable usability and accessibility issues on public pages

### Takeaway
The site passes on basic contrast for body text and buttons and gives every image an alt attribute, but has structural problems: the H1 is an eyebrow label on two key pages, there is no skip link or `<main>` landmark on the home page, dropdown toggles lose their focus outline, the 404 page's only recovery link is dead, and labels for the same destination vary widely.

### Cited Findings

**Heading structure** (fetched HTML; header excluded)
- Every one of 29 pages checked has exactly one H1. — e.g. [/pricing](https://puzzle.io/pricing), [/services](https://puzzle.io/services)
- Home: the H1 is the small mono eyebrow "Introducing Puzzle 2.0: AI-native accounting software + Puzzle account…" rendered at 12.6 px; the large visual headline is not the H1. — [Home](https://puzzle.io/)
- /ai-suite: H1 is the eyebrow "PUZZLE AI SUITE". — [/ai-suite](https://puzzle.io/ai-suite)
- /search: H1 is a marketing line unrelated to search. — [/search](https://puzzle.io/search)
- /for-accounting-firms marks four statistics ("98%", "25%", "50%", "96%") as H2 headings. — [/for-accounting-firms](https://puzzle.io/for-accounting-firms)
- /partners has 102 H2s (one per partner card). — [/partners](https://puzzle.io/partners)
- Level skips: /about uses H1 → H2 → H4 → H5 with no H3; /solutions/formation uses H2, H3, then H5; /legal/faq goes H1 → H3. — [/about](https://puzzle.io/about), [/solutions/formation](https://puzzle.io/solutions/formation), [/legal/faq](https://puzzle.io/legal/faq)
- Testimonial quotes are marked up as H2 on /ai-suite and /small-business. — [/ai-suite](https://puzzle.io/ai-suite), [/small-business](https://puzzle.io/small-business)

**Alt text** (fetched HTML; `<img>` outside the header)
- No image lacks an `alt` attribute on any of the 29 pages checked, but most alts are empty strings: home 37 of 54; /pricing 31 of 39; /services 33 of 38; /ai-suite 30 of 41; /solutions/startup 65 of 69; /small-business 69 of 73; /quickbooks 61 of 62; /quickbooks-migration 45 of 47; /security 28 of 29; /about 36 of 40; /customer-stories 25 of 47; /integrations 23 of 37; /solutions/formation 55 of 55. — URLs as named
- Whether the empty-alt images are decorative or informative (logos, product mock-ups, partner badges) was not classified.

**Landmarks, language, skip link** — [Home](https://puzzle.io/)
- `<html lang="en">` present. No skip-to-content link found. No `<main>` element on the home page (a `<main>` was present on /pricing).
- Keyboard order on the home page starts: announcement link → "Close announcement" → logo → Product toggle; there is no way to bypass the header.
- Three copies of the navigation exist in the DOM (desktop, tablet, phone); hidden copies were not confirmed to be removed from the accessibility tree.

**Keyboard focus** (live, Tab key, 1440 px) — [Home](https://puzzle.io/)
- Links and the close button show the browser default focus ring: computed `outline: auto 0.67px rgb(229,151,0)` (thin).
- The "Product" dropdown toggle, when focused, has computed `outline: none 0px` and no box-shadow, although it matches `:focus-visible`. The stylesheet contains `.w-dropdown-toggle:focus { outline: 0 }`, `.w-dropdown-link:focus { outline: 0 }`, `.w-nav-button:focus { outline: 0 }` and `.w-tab-link:focus { outline: 0 }`.
- Buttons built with the `button-component` class have explicit `:focus-visible` outline rules.
- Enter on the focused Product toggle opened the mega menu and set `aria-expanded="true"`.

**Dropdowns**
- Header dropdowns are click/Enter-only (`data-hover="false"`); the open mega menu dims and blurs the page behind it. — [Home](https://puzzle.io/)
- Escape-to-close and arrow-key behaviour: not tested.

**Colour contrast** (live, computed; 1440 px) — [Home](https://puzzle.io/)

| Pair | Foreground | Background | Size / weight | Ratio |
|---|---|---|---|---|
| Header nav links | rgb(10,11,11) | rgb(245,245,241) | 14 px / 500 | 18.03:1 |
| Header dropdown toggles | rgb(34,34,34) | rgb(245,245,241) | 14 px / 500 | 14.56:1 |
| "Book a demo" button | rgb(255,255,255) | rgb(10,11,11) | 14–18 px / 500 | 19.71:1 |
| "Try for free" button | rgb(10,11,11) | rgb(206,180,250) | 14 px / 500 | 10.82:1 |
| Hero eyebrow / H1 pill | rgb(10,11,11) | rgb(219,248,230) | 12.6 px / 400 | 17.44:1 |
| Hero paragraph | rgb(10,11,11) | rgb(243,244,241) | 18 px / 400 | 17.85:1 |
| Stat-card caption | rgba(10,11,11,0.7) | rgb(255,255,255) | 18 px / 400 | 7.57:1 |
| Footer column headings | rgba(10,11,11,0.4) | rgb(245,245,241) | 16 px | 2.67:1 (below 4.5:1) |
| Footer links | rgb(10,11,11) | rgb(245,245,241) | 16 px / 400 | 18.03:1 |
| Cookie banner "OK" | rgb(10,11,11) | rgb(206,180,250) | 15 px / 600 | 10.82:1 |
| Cookie banner "Opt out" | rgb(10,11,11) | rgb(255,255,255) | 15 px / 600 | 19.71:1 |

- A scan of all visible text on the home page found 34 distinct colour pairs; the only measurable pair under 4.5:1 was the footer column headings. Customer-story card text (white and light grey over photographs) could not be measured from computed colours.
- Small text exists: the home H1/eyebrow and the "Click here to play the full video" chip render at 12.6 px.

**Link and button text** — [Home](https://puzzle.io/)
- 38 visible links in the home page body; 5 open in a new tab without a visible indicator (all header conversions also use `target="_blank"`).
- `href="#"` controls: "Click here to play the full video", "Previous slide", "Next slide" (carousel arrows have accessible names).
- "Guarantee terms" next to the money-back claim is a `<span>` tooltip label, not a link or button; no focusable element was found for it.
- Repeated identical CTAs: "Book a demo" ×4 and "Chat with an expert" ×3 in the body, plus the header.
- The four "How much help do you want?" cards are whole-card links whose accessible text is the entire card content, all pointing to the same `/pricing` URL.
- No unnamed visible buttons or links were found on the home page.
- /pricing Add-ons tab has 11 links with identical text "Book a demo →" and identical target. — [/pricing](https://puzzle.io/pricing)
- /solutions/startup "See more startup resources" → `#`; /see-puzzle "Back to Puzzle" → `#`. — [/solutions/startup](https://puzzle.io/solutions/startup), [/see-puzzle](https://puzzle.io/see-puzzle)

**Inconsistent labels for the same destination**
- App sign-up (`app.puzzle.io/signup`): "Try for free" (header, /pricing), "Start free trial" (audience pages, /quickbooks), "Get started now" (/small-business), "Get started for free" (/security), "Switch to Puzzle" (/quickbooks). — URLs as named
- cal.com demo: "Book a demo", "Book a demo →", "Book a call with our team" (/solutions/startup final CTA). — [/solutions/startup](https://puzzle.io/solutions/startup)
- Slack chat: "Chat with an expert", "Talk to us", "Talk with an expert". — [/pricing](https://puzzle.io/pricing), [/services](https://puzzle.io/services)
- /see-puzzle: "See Puzzle in action", "See the platform", "How it works". — [Home](https://puzzle.io/)
- `/pricing?tab=accounting`: "Find accounting services", "Explore accounting services". — [/ai-suite](https://puzzle.io/ai-suite)
- "Sign in" (site) vs "Log in" (auth screens). — [auth.puzzle.io login](https://auth.puzzle.io/u/login/identifier)

**CTAs competing per screen** (live, 1440 x 900, first viewport of home) — [Home](https://puzzle.io/)
- Header: Book a demo, Try for free, Sign in, plus the announcement link. Hero: Book a demo, See Puzzle in action, Chat with an expert, and the video-play chip. That is 8 actionable prompts in the first screen, with "Book a demo" shown twice and the header's violet "Try for free" not repeated in the hero. The cookie banner adds OK / Opt out on first visit.
- At 375 px the first screen shows: Try for free (header), Book a demo, See Puzzle in action, Chat with an expert, video chip.

**Mobile menu at 375 px** — [Home](https://puzzle.io/)
- No horizontal overflow (`scrollWidth` = 375). Hamburger is 32 x 32 px and the announcement close icon 12 x 14 px (both below the 44 px touch-target guideline; hit-area padding not measured). Menu rows are about 68 px tall.
- Details of menu order and content are in section 1.

**404 behaviour**
- `https://puzzle.io/this-page-does-not-exist-xyz` and `/partners/x` return HTTP 404 with title "Page Not Found (404) | Puzzle AI Accounting Software", full header and footer, H1 "404", H2 "Page Not Found", one line of help text and a single "Home" button. — [404 test URL](https://puzzle.io/this-page-does-not-exist-xyz)
- The "Home" button's `href` is `#`; a scripted click left the URL unchanged after 2.5 s. No search field, suggestions or popular links on the page.

**Cookie banner** — [Home](https://puzzle.io/)
- Cookiebot bar fixed to the bottom of the viewport (full width, about 108 px tall at 1440 px), `role="region"`, not modal. Text: "By using this site, you accept cookies per our privacy policy." Buttons: "OK" (violet fill) and "Opt out" (white). No category choices in the bar.
- One click on "Opt out" hid the bar and set consent to necessary only (`preferences`, `statistics`, `marketing` all false, method "explicit"). A floating Cookiebot settings button remains bottom-left.
- The wording presents continued use as acceptance (implied-consent phrasing) and the accept button is the visually emphasised one.

**Media**
- Home has three `<video>` elements: two autoplay, all muted and looping, none with native controls; no pause control was identified. — [Home](https://puzzle.io/)

**Other**
- Stray CSS text leaks into the accessible text of two header elements (the logo link and the Accuracy AI card contain inline `<style>` blocks whose text appears in `textContent`). Rendered visibility is unaffected. — [Home](https://puzzle.io/)
- The "Help center" link carries a hard-coded `_gl=` tracking parameter copied into the href. — [Home](https://puzzle.io/)

### Inferences
- The thin default focus ring plus `outline: 0` on dropdown toggles, tabs and the mobile menu button means keyboard users lose track of focus exactly on the components that control navigation and the pricing tabs.
- The 404 "Home" link probably relies on a missing or broken interaction; a mistyped URL leaves the header as the only way out.
- Empty alt attributes on 80–100% of images on product pages suggest product mock-up images and logos are being hidden from screen readers wholesale rather than judged individually.

### Gaps
- No screen-reader testing, no automated audit (axe/Lighthouse), no zoom/reflow test, no reduced-motion test.
- Contrast was measured on the home page only; dark violet bands, pricing cards and subpages were not measured.
- The 404 "Home" link was tested with a scripted click, not a physical mouse click.
- Focus visibility inside the open mega menu, the pricing tabs and the mobile menu was not tabbed through.
- Hover states and touch-target padding were not measured.

---

## 7. Claims and proof points, and where they appear

### Takeaway
Puzzle repeats a small set of numbers (10,000+ companies, 85–90% auto-categorisation, 50% faster close with a money-back guarantee, 12,000+ bank connections), but the customer count, the guarantee wording and the migration price are stated differently on different pages.

### Cited Findings

| Claim | Where |
|---|---|
| "10,000+ companies trust Puzzle" / "10,000+ companies run on Puzzle" | Trust strip on [Home](https://puzzle.io/), [/pricing](https://puzzle.io/pricing), [/services](https://puzzle.io/services), [/ai-suite](https://puzzle.io/ai-suite), [/api-mcp](https://puzzle.io/api-mcp), [/solutions/startup](https://puzzle.io/solutions/startup), [/small-business](https://puzzle.io/small-business), [/quickbooks](https://puzzle.io/quickbooks), [/quickbooks-migration](https://puzzle.io/quickbooks-migration), [/integrations](https://puzzle.io/integrations), [/see-puzzle](https://puzzle.io/see-puzzle) |
| "7,000+ companies and firms" | Closing line of [/for-accounting-firms](https://puzzle.io/for-accounting-firms) (conflicts with 10,000+) |
| 85–90% of transactions categorised automatically, "no rules to write" | [Home](https://puzzle.io/) stat card; [/pricing](https://puzzle.io/pricing) Starter list; [/quickbooks](https://puzzle.io/quickbooks); [/integrations](https://puzzle.io/integrations); [/customer-stories](https://puzzle.io/customer-stories) |
| "up to 90%" auto-categorisation ("Puzzlebot") | Partner card copy on [/partners](https://puzzle.io/partners) |
| "99% auto-categorization" with Ramp | Blog teaser on [/solutions/startup](https://puzzle.io/solutions/startup) |
| "50% faster month-end close — or your money back*" with a "Guarantee terms" tooltip | [Home](https://puzzle.io/) stat card and guarantee banner |
| "Up to 50% faster month-end" | [Home](https://puzzle.io/), [/quickbooks](https://puzzle.io/quickbooks), [/solutions/startup](https://puzzle.io/solutions/startup) |
| "50% Time Savings Guaranteed": manual work reduced by 50% versus QuickBooks or a refund | [/offer-50](https://puzzle.io/offer-50) (orphan campaign page) |
| 12,000+ banks and cards via Plaid | [Home](https://puzzle.io/), [/quickbooks](https://puzzle.io/quickbooks) |
| "60+ financial tools" integrate | [/partners](https://puzzle.io/partners) intro (the /integrations index lists 14) |
| 99.99% (label not captured) | [/integrations](https://puzzle.io/integrations) |
| $50B+ (label not captured) and 10,000+ | [/api-mcp](https://puzzle.io/api-mcp) |
| 14-day free trial | [Home](https://puzzle.io/) hero trust line and "Try the AI suite free for 14 days"; [/partners](https://puzzle.io/partners) partner cards |
| "Free migrations with 100% data accuracy" | [/solutions/startup](https://puzzle.io/solutions/startup), [/small-business](https://puzzle.io/small-business) |
| "Migrations ($149 per system) with 100% data accuracy" | [/for-accounting-firms](https://puzzle.io/for-accounting-firms) |
| Migration in about 3–5 or 5–7 business days | [/quickbooks-migration](https://puzzle.io/quickbooks-migration) |
| Firm results: 2x faster categorisation; bank reconciliations "from 2 hours to 5 minutes"; stats 98%, 25%, 50%, 96% | [/for-accounting-firms](https://puzzle.io/for-accounting-firms) |
| Customer metrics: 8 hours saved weekly; 7 hours saved monthly; 50% faster reconciliation with Mercury | [/ai-suite](https://puzzle.io/ai-suite) |
| Case-study headlines: PropertyLenz 87% faster workflows; VibeGrade 65% faster close; Ternwheel 98% less close time; Trivium 81% of reconciliations automated; Burkland 25% faster close; Accountalent 3+ hours saved per client per month | [Home](https://puzzle.io/), [/customer-stories](https://puzzle.io/customer-stories), [/for-accounting-firms](https://puzzle.io/for-accounting-firms) |
| "$15K saved" founder quote | [/solutions/startup](https://puzzle.io/solutions/startup) |
| Price comparison against QuickBooks ($38 / $140 / $340 vs $30 / $72 / $120) and Intuit's "750+ apps" | [/quickbooks](https://puzzle.io/quickbooks) |
| Investor and accelerator association (500 Global, a16z, Afore Capital and others as partner cards) | [/partners](https://puzzle.io/partners) |
| Press: VentureBeat feature | [/api-mcp](https://puzzle.io/api-mcp) |

- The home page mock-up figures ($1,842,500 cash, $118K/mo burn, 15.6 months runway) are illustrative product UI, not claims. — [Home](https://puzzle.io/)

### Inferences
- The guarantee is expressed three ways (faster close, time savings versus QuickBooks, "up to 50%"), and its terms sit in a non-focusable tooltip, so the strongest promise on the site is also the hardest to verify.
- "60+ tools" versus 14 integration pages, and 10,000+ versus 7,000+, suggest pages updated at different times rather than different definitions.

### Gaps
- Guarantee terms text (the tooltip content) was not read.
- Labels for the 99.99%, $50B+, 98%, 25%, 50% and 96% figures were not captured.
- Security certifications (e.g. SOC 2) on /security: no matching text was captured by the numeric/keyword scan; the page body was not read in full, so this is unknown rather than absent.
- No third-party verification of any claim was attempted; all are the company's own statements.
