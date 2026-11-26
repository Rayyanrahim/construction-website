# puzzle.io teardown

Observed 23 November 2026 from the public site only, as an anonymous visitor (cookie banner set to "Opt out"). Nothing was signed in to, and no source, copy or assets were taken into this project. Measurements are computed styles read in the browser at 1440 px and 375 px wide unless stated.

## Summary

- **What it is:** the marketing site for Puzzle, AI accounting software for startups and small businesses, now sold together with human bookkeeping services. The app itself lives separately at `app.puzzle.io`.
- **How it is built:** Webflow. No custom front-end framework, no GSAP, almost no scroll animation. Custom code is limited to about 27 KB of inline script, Swiper for one carousel and one Finsweet attribute script.
- **Why it looks good:** a tight system rather than effects. Three typefaces with fixed jobs, a warm off-white page with one deep violet contrast band, pastel accent tints, flat cards with hairline borders, and product UI redrawn as HTML mock-ups instead of screenshots.
- **Weakest part:** the tracking load. Roughly 20 third-party services fire on the home page, and most of the 116 requests are theirs.
- **Most borrowable ideas:** the body-size-driven scale (everything shrinks in three steps by changing one font size), the eyebrow / headline / card rhythm, the "pick your level of help" selector section, and the restraint on motion.

## What the product is and who it is for

- Positioning on the home page: "Puzzle 2.0", an AI-native accounting platform plus optional accounting services on top. The hero frames it as a choice between software and services, then answers "both".
- Two offers shown side by side: software you run yourself (plans from $30/mo) and software plus services (from $99/mo per entity).
- Audiences, each with its own page: startups, small businesses, and accounting firms / partners.
- Proof points repeated across pages: 10,000+ companies, 85–90% automatic categorisation, 50% faster month-end close with a money-back guarantee, 12,000+ bank connections.
- Current campaign: an MCP server that connects the books to Claude and ChatGPT, promoted in a dismissible bar above the header on every page.
- Conversion paths: "Try for free" (app sign-up), "Book a demo" (a cal.com booking page), "Chat with an expert".

## Site map

The public `sitemap.xml` lists 509 URLs. `robots.txt` allows everything.

| Group | Count | Notes |
|---|---|---|
| Top-level pages | 52 | product, audience, comparison and campaign pages |
| `/blog/*` | 257 | plus 12 `/category/*` and 16 `/author/*` pages |
| `/partners/*` | 119 | directory of accounting partner firms |
| `/case-studies/*` | 21 | customer stories |
| `/integrations/*` | 14 | one page per integration |
| Other | 18 | legal, founder guides, resource guides, `/solutions/*` |

The blog, partner directory, case studies and integrations are clearly Webflow CMS collections: that is about 440 of the 509 pages generated from templates.

**Top-level page types**

- Product: `/ai-suite`, `/services`, `/api-mcp`, `/ai-close`, `/accrual-automation`, `/invoicing`, `/revenue-recognition`, `/accuracy-ai`, `/integrations`
- Audience: `/solutions/startup`, `/small-business`, `/for-accounting-firms`, `/accounting-partners`
- Comparison / SEO: `/quickbooks`, `/quickbooks-migration`, `/xero-alternative`, `/digits-alternative`, `/pilot-alternative`, `/bench-alternative`, `/kruze-alternative`, plus two "connect Claude/ChatGPT to accounting software" pages
- Company: `/pricing`, `/about`, `/security`, `/customer-stories`, `/blog`
- Lead magnets and tools: time-savings calculator, ROI page, AI accounting quiz, playbooks and founder guides

**Navigation**

- Announcement bar (violet tint, dismissible) → sticky header.
- Header: logo, three dropdowns (Product, Companies, Resources), three plain links (Accounting Partners, QuickBooks Alternative, Pricing), then Book a demo (black), Try for free (violet), Sign in (text).
- Product opens a mega menu: two columns of icon + title + one-line description, and a featured card on the right with an illustration. Dropdowns open on click, not hover.
- Footer: logo, tagline and three social icons on the left, then five link columns (Product, Companies, Resources, Support, Company) and a legal row.

**Home page section order**

1. Hero: eyebrow pill, headline, paragraph, two buttons plus a text link, a trust line; looping video on the right
2. Four stat cards
3. "Two ways to run your books": white card (software) next to deep violet card (software + services)
4. AI suite: the only full-width dark violet band; alternating copy and mocked-up product UI (chat thread, task list with approve buttons), ending in a slim call-to-action strip
5. Services: two plan cards, then four smaller project cards
6. "How much help do you want?": four numbered quote cards, each mapping to a recommended plan
7. Platform (mint card) next to integrations (white card with logo chips)
8. Guarantee banner (lavender tint) with one button
9. Customer stories carousel (photo cards, arrow controls)
10. Migration: centred headline, two buttons, a three-step timeline switcher, three result cards
11. Accounting firms banner
12. Final call to action on dark violet
13. FAQ: two tabs, accordion rows
14. Footer

**Subpage pattern.** Product and audience pages repeat one skeleton: hero → logo/trust strip ("10,000+ companies trust Puzzle") → 3–6 feature sections → one dark violet band → testimonial or stories → final call to action → FAQ. Pricing, services, AI suite, API/MCP, QuickBooks and partner pages all end with an FAQ, and the home page carries `FAQPage` and `SoftwareApplication` structured data.

## Tech stack

| Layer | What was observed | Evidence |
|---|---|---|
| Site builder | Webflow | `data-wf-site` / `data-wf-page` attributes, `w-` classes, assets on `cdn.prod.website-files.com`, Webflow's jQuery 3.5.1 bundle |
| Hosting / CDN | Webflow hosting behind a caching proxy | `data-wf-domain=webflow.puzzle.io`; response headers show `server: Google Frontend`, `x-served-by: cache-…`, `x-cache: HIT`, `x-timer` (Fastly-style) and a custom `x-fh-requested-host` vary key. The proxy vendor is not identifiable from outside |
| Delivery | HTTP/2 (HTTP/3 advertised), Brotli, HSTS | HTML is about 45 KB compressed, cached for 60 seconds |
| CSS | Webflow-generated: one shared stylesheet plus one per-page stylesheet | about 1,750 rules, 125 custom properties, 23 inline `<style>` blocks from embeds |
| JavaScript | Webflow runtime + jQuery; Swiper 12 (jsDelivr) for the stories carousel; Finsweet "mirror click" attribute; about 27 KB of inline custom script using `IntersectionObserver` | no React, Next, Vue, GSAP, Lenis or Lottie present |
| Fonts | Three self-hosted families from the Webflow CDN: Haskoy, General Sans, JetBrains Mono (variable) | no Google Fonts or Adobe Fonts request |
| Images | SVG, WebP and AVIF; 48 of 88 images lazy-loaded | 158 inline SVGs for icons |
| Video | Three muted, looping MP4s with poster images, hosted on the Webflow CDN | no YouTube/Vimeo/Wistia embed on the home page |
| Consent | Cookiebot | banner with Opt out / OK |
| Booking, app, help | cal.com for demos, `app.puzzle.io` for the product, `help.puzzle.io` for docs | link targets |

**Analytics and marketing scripts seen on the home page**

- Tag management and product analytics: Google Tag Manager, gtag (three IDs), PostHog (reverse-proxied through `ph.puzzle.io`), RudderStack, Ahrefs Analytics
- Ad pixels: Meta (pixel plus conversions-API helper), LinkedIn Insight, Reddit, Microsoft/Bing UET, StackAdapt, DoubleClick, an OpenAI ads SDK (`bzrcdn.openai.com`)
- Visitor identification and attribution: Syft/RB2B, Ryze, PartnerStack (affiliate links via `grsm.io` / `partnerlinks.io`)

The home page made 116 requests: 29 to the Webflow CDN and most of the rest to the services above. The DOM is large (about 10,000 nodes), mostly because three copies of the navigation (desktop, tablet, phone) are all in the markup.

## Design system

**Colour** (from the site's CSS custom properties)

| Role | Value |
|---|---|
| Page background ("powder") | `#f3f4f1` / `#f5f5f1` |
| Text ("neutral black") | `#0a0b0b`, with 10–90% alpha steps for secondary text and borders |
| Card surface | white |
| Divider / muted surface ("alabaster") | `#e4e4dd` |
| Brand violet: dark / deep / medium / light | `#311164` / `#8a4ef4` / `#ceb4fa` / `#f3edfe` |
| Brand green: deep / medium / light | `#50faab` / `#96fccd` / `#cafde6` |
| Supporting tints (each in deep / medium / light) | blue `#3edcff`, pink `#ff85ce`, orange `#ff9626` |

Usage is disciplined: off-white for nearly every section, dark violet for exactly one feature band and the final call to action, medium violet for the primary "Try for free" button, mint green for the logo, eyebrow pills and one highlight card. The blue, pink and orange families barely appear on the home page.

**Type**

| Family | Job | Weights |
|---|---|---|
| Haskoy | body, buttons, navigation, the hero headline | 400, 500, 600 |
| General Sans | section headings | 500 |
| JetBrains Mono | uppercase eyebrow labels and tags | 400 |

Measured sizes:

| Element | 1440 px | 375 px |
|---|---|---|
| Body | 18 px / 1.4 | 14 px / 1.4 |
| Hero headline | 54 px / 1.2, weight 500 | 42 px / 1.2 |
| Section heading | 38.7 px / 1.2, weight 500 | 30.1 px / 1.2 |
| Card heading | about 28 px, weight 500 | scales down with body |
| Secondary text | 16 px | about 14 px |
| Eyebrow (mono, uppercase) | 14.4 px | about 11 px |
| Button label | 18–18.7 px, weight 500 | 14.6–16 px |

Headings are never bold: 500 is the heaviest weight in regular use, and the tokens also define a 52 / 44 / 36 / 28 / 20 px heading ladder with line heights of 1.05–1.3.

**Scale mechanism.** Body font size is 18 px on desktop, 16 px at 991 px and below, 14 px at 767 px and below. Component sizes, padding, gaps and radii are set in `em`, which is why measured values are odd numbers such as 18.72 px or 9.36 px. Changing one number rescales the whole page.

**Spacing and layout**

- Container: max width 1440 px, padding 81 px top/bottom and 54 px sides on desktop (4.5 em / 3 em); 42 px / 28 px on phone.
- Sections have no padding of their own; the container carries it. Card grids use gaps of roughly 1–2 em.
- Breakpoints: 991, 767 and 479 px (Webflow defaults), plus custom rules for 992–1350 px and 1920 px and up.

**Radii, borders, shadows**

- Buttons: 8 px in the header, about 9.4 px elsewhere
- Cards: about 15–19 px; large panels about 29 px; pills and tags fully rounded
- Borders: hairlines (under 1 px) in black at low alpha
- Shadows: almost none. One soft violet glow (`0 2px 20px`, 20% alpha) on nine elements; everything else is flat

**Buttons**

| Variant | Look | Hover |
|---|---|---|
| Primary dark | black fill, white text | fill changes to dark violet |
| Primary violet | medium-violet fill, black text | lighter violet |
| Outline | transparent, hairline black border | 10% black tint |
| Outline on dark | transparent, white border | 10% white tint |
| Text link | label plus arrow, no box | opacity drop |

Sizes: 36 px tall in the header, 49–56 px in the page, 30 px side padding, 44–48 px tall and full width on phones. Transitions are 0.2–0.4 s on all properties.

**Cards.** White on off-white with a hairline border, generous padding, a mono eyebrow, a heading, then a checklist or paragraph and an optional button pinned to the bottom. Emphasis comes from swapping the fill (dark violet, mint, lavender), not from shadow or size.

**Icons and imagery.** Thin single-colour line icons as inline SVG; check marks for lists; arrows after link labels. Photography is warm and people-centred (hero video, story cards). Product is shown as HTML/CSS mock-ups of chat threads, tables and stat tiles rather than screenshots. A faint pixel-block pattern decorates the dark violet bands, echoing the logo.

## Layout and interaction patterns

**Hero.** Two columns at desktop: text left (about 600 px), rounded video card right (610 px). Order is eyebrow pill → headline → paragraph → two buttons → text link → trust line. The video autoplays muted and loops, with a "play the full video" chip over the corner. The stat cards peek above the fold at 900 px height.

**Scroll behaviour.** The header and announcement bar are `position: sticky` (about 119 px tall together), solid background, no blur or shrink. There are effectively no scroll-triggered animations: one Webflow interaction on the page, no running animations at rest, two keyframe rules in the CSS. A `prefers-reduced-motion` rule is present.

**Hover and click**

- Buttons swap background colour; footer and text links change opacity
- Navigation dropdowns open on click
- The customer stories row is a Swiper carousel with arrow buttons
- The migration section has a three-step switcher (Right now / In 5 min / 1st of month) that changes the highlighted column
- FAQ uses two tabs and accordion rows with chevrons

**Responsive behaviour at 375 px**

- No horizontal overflow; page length grows from about 12,400 px to about 16,250 px
- Hero becomes a centred single column: pill, headline (42 px), paragraph, full-width stacked buttons, then the video
- Every card grid collapses to one column; cards keep their fills and order
- Header reduces to logo, "Try for free" and a 32 px hamburger; the menu slides in from the right over a blurred page
- The announcement bar text is shortened for phones rather than wrapped

**Things that look like rough edges**

- The page's `h1` appears to be the small mono eyebrow line; the large visual headline is a styled non-`h1` element (checked at about 1024 px wide)
- Two generations of styling coexist: older `button-component` / `section-main` classes with Webflow variants next to a newer `c-` / `cc-` naming system, and legacy colour variables next to the newer `--_colors---*` set
- During one phone-width scroll a screen-height stretch between the stats and the next section painted blank in a screenshot. The cards were present and visible in the DOM, so this may be a capture timing artefact; not confirmed either way

## What makes it work, and what could be borrowed

**Why it works**

- **One idea per section, in a fixed rhythm.** Mono eyebrow, short headline, one supporting line, then cards. A visitor learns the pattern in two sections and can skim the rest.
- **Colour does the hierarchy.** With a near-monochrome base, a single dark band and one tinted card per row are enough to steer attention. No gradients, glows or heavy shadows.
- **Type roles are strict.** Mono is only ever a label, the display face is only ever a heading, and nothing is bold. This is most of the "designed" feel.
- **The product is shown, not described.** HTML mock-ups of real answers and tasks are sharper than screenshots, scale with the layout and stay crisp on phones.
- **Objections are handled in the layout.** Price sits on the offer cards, the guarantee gets its own banner, "nothing changes until you approve" sits under the mock-up, and the FAQ closes every sales page.
- **A self-selection section.** Four first-person statements, each mapped to a plan, turns a pricing decision into "which of these sounds like me".
- **Motion is nearly absent**, so the page feels fast and calm, and the few moving things (hero video, carousel) get noticed.

**Approaches worth borrowing (as ideas, not assets)**

1. Drive the whole scale from body font size with `em` units, and step it down at two breakpoints. For this project that would sit naturally in `src/theme.css`.
2. Split the type into three roles: a label face, a heading face and a body face, with a weight ceiling of 500–600.
3. Use an off-white page with white cards and hairline borders, and reserve one saturated dark colour for a single band per page.
4. Put a stat row directly under the hero and repeat one trust line across pages.
5. Add a "which describes you?" selector that routes visitors to the right service.
6. End every service page with a final call to action followed by an FAQ, and mark the FAQ up as structured data.
7. Keep hover states to a colour swap and skip scroll animation unless it explains something.

**What not to copy**

- The tracker count. It adds dozens of requests and a consent banner for little visitor benefit.
- Three duplicated navigation trees in the markup; one responsive nav is lighter.
- The heading-tag slip on the hero.

## Limits of this teardown

- Only the home page was inspected visually. Eleven other pages were read for structure (headings, section counts) but not measured.
- Hosting vendor behind the proxy, build process and CMS structure are inferred from headers, markup and URL patterns.
- Performance was not benchmarked; no Lighthouse or field data was collected.
- Hover behaviour was read from the stylesheet rules rather than recorded for every element.
