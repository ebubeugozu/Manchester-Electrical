# Manchester Electrical — Website Redesign & Elementor Free Implementation Handover

> **Status:** Prospective client redesign concept (not an authorised replacement for `manchesterelectrics.com`). Keep staging/preview environments `noindex, nofollow` until client approval.

---

## 1. Global Colour Palette

| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| Midnight Navy | `#0B1626` | Primary dark authority canvas (heroes, testimonials, footer, primary dark buttons) |
| Deep Steel Navy | `#132438` | Elevated dark card surfaces, secondary dark buttons |
| Technical Amber | `#F5C542` | Primary CTAs (`Discuss Your Project`), engineering focus rings, high-intent markers |
| Technical Amber Hover | `#E5B32E` | Hover state for primary CTA buttons |
| Porcelain White | `#F6F7F9` | Alternating light structural section canvas |
| Pure White | `#FFFFFF` | Primary light canvas & card interiors |
| Primary Dark Text | `#101827` | Body headlines and high-contrast ink |
| Slate Text | `#475569` | Secondary copy, descriptions, captions |
| Subtle Borders | `#DCE2E8` | 1px structural hairline borders & dividers |

---

## 2. Typography Settings

- **Headings (`h1`–`h4`)**: `Manrope` (Weights `600`, `700`; tight tracking, `text-wrap: balance`)
- **Body**: `Plus Jakarta Sans` (Weights `400`, `500`, `600`; line-height `1.6`, measure max `65–75ch`)
- **Technical References / Tabular Numbers**: `IBM Plex Mono` (`400`, `500`) + `font-variant-numeric: tabular-nums`
- **Scale**:
  - Homepage H1: `36px` (mobile) → `48px` (tablet) → `64px` (desktop)
  - Inner-page H1: `34px` (mobile) → `46px` (tablet) → `56px` (desktop)
  - Section H2: `28px` (mobile) → `36px` (tablet) → `42–44px` (desktop)
  - Card H3: `20–26px`
  - Body text: `16–18px`
- **WordPress Self-Hosting**: Download optimised `.woff2` subsets via Fontsource / Google Webfonts Helper and load via child theme `@font-face` with `font-display: swap`.

---

## 3. Responsive Spacing System

- **Max Content Width**: `1280px` (`max-w-[1280px]`)
- **Horizontal Padding**: `20px` (mobile) · `32px` (tablet) · `48px` (desktop)
- **8px Scale**: `8, 16, 24, 32, 40, 48, 64, 80, 96, 120px`
- **Section Vertical Padding**: `64px` (mobile) · `80px` (tablet) · `96–112px` (desktop)
- **Card Padding**: `24px` (mobile) · `32px` (desktop)

---

## 4. Button & Card Styles

- **Primary Button**: `bg-[#F5C542]`, `text-[#0B1626]`, `min-height: 48–52px`, `border-radius: 9px`, `font-weight: 600`
- **Secondary Dark/Light Button**: `bg-[#132438]` with `border-white/20` on dark sections; `border-[#DCE2E8]` on light sections (`border-radius: 8–9px`, `min-height: 44–52px`)
- **Cards**: `border-radius: 16px`, `1px solid #DCE2E8` (no heavy drop shadows, no `border-l-4` accent bars, no pill badge sandwiches)

---

## 5. Complete Page & Section Inventory

1. **Home (`/`)** — 14 sections: Signature Split Hero, Accreditation Strip, Company Introduction, Core Service Solutions (expandable), Social Housing Spotlight, Epix Workflow Diagram, Why Manchester Electrical (`01.`–`05.`), Selected Work, 100A Double-Pole Isolators & Hardware Spec, 4-Stage Delivery Workflow, Verified Client Testimonials, Greater Manchester Coverage Map, Homepage FAQs, Final Conversion Band.
2. **Social Housing (`/social-housing-associations/`)** — 10 sections: Hero, Sector Accountability Intro, 8 Core Capabilities Grid, MSV External Audit Proof Band, Epix Governance & Adam Kidd Testimonial, Dedicated Ventilation & PIV Section (`#ventilation`), Programme Track Record & Chris Rawcliffe Testimonial, Interactive EICR Scope Organiser (`#programme-organiser`), Housing Procurement FAQs, Tender CTA.
3. **Electrical Testing & Compliance (`/periodic-inspecting-and-testing/`)** — 7 sections: Hero, UK Regulatory Interval Guidance (5-yr PRS/Social vs 1–5 yr Commercial & 28-day remedials), Interactive 8-Service Testing Explorer, 5-Stage BS 7671 Inspection & C1/C2/C3/FI Coding, 100A Double-Pole Isolators & DNO Isolation Schematic (`#double-pole-isolators`), Epix Certificate Access, Testing FAQs & CTA.
4. **About & Our Work (`/about/`)** — 7 sections: Hero, Verified Corporate Record (`12340811`, Est. 2014), 5 Core Values (`Safety`, `Sustainability`, `Integrity`, `Quality`, `Reliability`), Documented Project Experience (`#project-experience`), Accreditations & Epix Workflow, Optional M·E Brand Monogram Concept Showcase, Client Endorsements, Health & Safety + Governance Policy Hub.
5. **Contact & Project Enquiries (`/contact/`)** — 4 major bands: Hero & Direct Contact Strip, 6-Pathway Interactive Intake Form (with conditional B2B/portfolio fields, validation & demo confirmation), What Happens Next Sidebar, Coverage Map & Enquiry FAQs.

---

## 6. Elementor Free Widget Mapping

| Component / Section | Elementor Free / Free WordPress Equivalent |
| :--- | :--- |
| Global Header & Mobile Drawer | Astra Free Header Builder (3-zone layout + mobile off-canvas drawer) |
| Split Heroes & Spotlight Bands | Elementor Flexbox Container (`row`, `50/50` or `48/52`, `align-items: stretch`) + Heading, Text Editor, Button & Image widgets |
| Accreditation & Core Value Grids | Elementor Grid Container (`4 columns` / `5 columns`, `1px` border via Container Border controls) |
| Expandable Service Scopes & FAQs | Elementor Accordion widget (or custom lightweight CSS/JS `<details>` in HTML widget) |
| Testing Service Explorer Tabs | Elementor Tabs widget (vertical/horizontal styling via Additional CSS) |
| Epix, Coverage, Isolator & PIV Diagrams | Elementor HTML widget containing the clean inline `<svg>` code |
| Project & Tender Enquiry Form | **Fluent Forms Free** with conditional field groups (`Social housing` / `Commercial` / `Testing`) |
| EICR Scope Organiser | Elementor HTML widget (vanilla JS form redirecting to `/contact/?service=...&count=...` via query params supported by Fluent Forms Free!) |
| Testimonials | Elementor Testimonial widget or Flexbox Container + Text Editor |
| Footer & Policy Modals | Astra Free Footer Builder + dedicated WordPress policy pages (`/privacy-policy/`, `/cookie-policy/`, `/modern-slavery-policy/`) |

---

## 7. Required Free Plugins

1. **Astra Free** — Lightweight theme with built-in Header/Footer Builder.
2. **Elementor Free** — Page layout builder (Flexbox & Grid containers only).
3. **Fluent Forms Free** — Conditional logic, validation, clean styling, query-parameter prefill.
4. **Rank Math Free** (or Yoast SEO Free) — Titles, meta descriptions, XML sitemap, `robots.txt`, Organization/LocalBusiness/FAQ schema.
5. **Complianz Free** — UK GDPR / PECR granular cookie consent banner & script blocking.
6. **WP Mail SMTP Free** — Authenticated transactional form notifications.
7. **LiteSpeed Cache** (or host-level caching) — Page caching, WebP delivery, minification.

---

## 8. Custom CSS & Minimal JavaScript (WordPress Additional CSS)

- Place `:root` colour tokens, `Manrope` / `Plus Jakarta Sans` typography clamp rules, `.me-btn-primary` (`#F5C542`), `.me-card` (`border-radius: 16px; border: 1px solid #DCE2E8`), `:focus-visible`, and `@media (prefers-reduced-motion: reduce)` inside **Appearance → Customize → Additional CSS**.
- Only ~1.5 KB of vanilla JS is required in WordPress for the EICR Scope Organiser query-string handoff to Fluent Forms Free.

---

## 9. Image Asset Inventory & Usage Notes

All 6 visual assets in this concept were generated specifically as photorealistic UK electrical engineering & housing scenes (no external hotlinking, no watermarks). In production WordPress, convert to **WebP/AVIF** at `1600px` (hero desktop), `1024px` (tablet), and `640px` (mobile) and prioritise real photography of Manchester Electrical's engineers/vehicles where approved:

| Filename (Concept) | Production Optimised Filename | Page Placement | Alt Text Focus |
| :--- | :--- | :--- | :--- |
| `hero_manchester_commercial_*.jpg` | `manchester-electrical-commercial-switchgear.webp` | Home Hero & About Portfolio | Engineer testing three-phase commercial distribution board |
| `hero_social_housing_*.jpg` | `greater-manchester-social-housing-estates.webp` | Home Spotlight & Social Housing Hero | Contemporary UK red-brick social housing properties |
| `hero_eicr_testing_*.jpg` | `bs7671-eicr-consumer-unit-testing.webp` | Testing & Compliance Hero | Engineer testing UK metal-clad RCBO consumer unit |
| `hero_about_engineering_*.jpg` | `manchester-commercial-electrical-containment.webp` | About & Our Work Hero | Commercial Manchester interior with galvanised containment |
| `hero_contact_team_*.jpg` | `manchester-electrical-project-scoping-desk.webp` | Contact & Enquiries Hero | Electrical schematics & compliance clipboard desk |
| `feature_isolator_ventilation_*.jpg` | `uk-100a-double-pole-isolator-consumer-unit.webp` | Home Isolators, Social Housing & Testing Isolators | UK 100A double-pole isolator beside modern consumer unit |

> **Important:** All generic/illustrative images must carry captions or context clarifying they illustrate electrical services rather than claiming to depict specific Manchester Electrical client addresses.

---

## 10. SEO Titles & Meta Descriptions (All 5 Pages)

| URL | Title (<= 60 chars) | Meta Description (120–160 chars) |
| :--- | :--- | :--- |
| `/` | `Electrical Contractors Manchester \| Manchester Electrical` | `Established Manchester electrical contractors delivering social housing programmes, EICR testing, commercial installations and specialist isolator works.` |
| `/social-housing-associations/` | `Social Housing Electrical Contractors \| Manchester Electrical` | `NAPIT approved electrical contractor supporting housing associations with EICR programmes, remedial works, electric radiator upgrades, ventilation and 100A isolators.` |
| `/periodic-inspecting-and-testing/` | `EICR & Electrical Testing Manchester \| Manchester Electrical` | `BS 7671 EICR inspections, commercial periodic testing, landlord safety certificates, PAT testing and emergency lighting checks across Greater Manchester.` |
| `/about/` | `About & Our Work \| Commercial Electrical Contractor Manchester` | `Established in 2014, Manchester Electrical & Co Ltd delivers safety-led commercial, social housing and domestic electrical contracting from Abbey Hey, Manchester.` |
| `/contact/` | `Contact & Project Enquiries \| Manchester Electrical` | `Discuss a commercial electrical contract, social housing EICR programme, ventilation upgrade or domestic work with Manchester Electrical. Call 0161 732 7769.` |

---

## 11. Primary & Secondary Keyword Mapping

- **Home**: *Electrical contractors Manchester* (Primary); *Commercial electricians Manchester*, *Electrical maintenance Greater Manchester*, *Electrical installation services Manchester* (Secondary).
- **Social Housing**: *Social housing electrical contractors* (Primary); *Social housing EICR programmes*, *Housing association electrical services*, *Housing association ventilation services* (Secondary).
- **Testing & Compliance**: *EICR Manchester*, *Electrical testing Manchester* (Primary); *Commercial electrical testing*, *Landlord electrical safety certificates*, *PAT testing Manchester* (Secondary).
- **About & Our Work**: *Electrical contracting company Manchester* (Primary); *Commercial electrical contractor Greater Manchester*, *Electrical compliance specialists* (Secondary).
- **Contact**: *Electrical contractor quotation Manchester* (Primary); *Social housing electrical tender enquiries*, *Commercial electrical project enquiries* (Secondary).

---

## 12. Structured Data (JSON-LD) Strategy

- Implemented dynamically per route (`Electrician` + `Organization`, `WebSite`, `BreadcrumbList`, and `FAQPage` matching visible questions).
- Strictly avoids fabricated `AggregateRating` or `Review` star-rating schema.

---

## 13. Internal Linking Plan

- Global Header & Footer link all 5 primary pages cleanly.
- Homepage service cards route directly with context preselection to `/social-housing-associations/`, `/periodic-inspecting-and-testing/#double-pole-isolators`, `/social-housing-associations/#ventilation`, `/about/#project-experience`, and `/contact/`.
- Social Housing EICR Scope Organiser transfers structured portfolio metadata straight to `/contact/`.

---

## 14. Form Field & CRM Mapping (Fluent Forms Free → n8n / HubSpot / Google Sheets)

| Form Field (`name`) | Fluent Forms Key | HubSpot / CRM Property | n8n Webhook Key |
| :--- | :--- | :--- | :--- |
| Full Name | `full_name` | `firstname` / `lastname` | `contact_name` |
| Company / Organisation | `organisation` | `company` | `organisation_name` |
| Email Address | `email` | `email` | `contact_email` |
| Telephone Number | `telephone` | `phone` | `contact_phone` |
| Customer Type | `customer_type` | `industry` / `segment` | `sector_segment` |
| Service Pathway | `service_pathway` | `dealtype` / `service_interest` | `service_category` |
| Project Location / Postcode | `location` | `city` / `zip` | `project_location` |
| Approx. Properties / Sites | `property_count` | `portfolio_size` (custom) | `property_count` |
| Preferred Timeframe | `timeframe` | `target_start_window` (custom) | `timeframe` |
| Tender / Scope Notes | `tender_notes` | `description` | `procurement_notes` |
| Requirements Summary | `requirements` | `hs_lead_summary` | `project_brief` |
| Marketing Opt-In (Unchecked) | `marketing_opt_in` | `hs_email_optout` (inverse) | `marketing_consent` |

---

## 15. Proposed Lead-Management Automation Workflow

1. **Enquiry Submission** → Fluent Forms validates required inputs and fires controlled n8n webhook (or SMTP notification).
2. **Categorisation & CRM Sync** → n8n branches by `service_category` (`Social Housing`, `Commercial`, `Testing`, `Domestic`), creates/updates CRM contact & deal in stage **New enquiry**.
3. **Internal Routing & Acknowledgement** → Sends transactional acknowledgement email to enquirer; notifies assigned estimating/project lead in Manchester office.
4. **Pipeline Stages**: `New enquiry` → `Awaiting review` → `Qualified opportunity` → `Site visit or project discussion` → `Quotation preparation` → `Quotation submitted` → `Follow-up required` → `Won` / `Closed or lost`.
5. **Epix Handover Note**: **Do not assume Epix exposes a public API.** Handover of won jobs into Epix remains manual/approved operational entry unless Epix API documentation and client authorisation are verified.

---

## 16. Privacy, Cookies & UK Data Protection (ICO / PECR / UK GDPR / DUAA)

- Replaced the legacy site's implied-consent banner (*"If you continue to use this site we will assume that you are happy with it"*) with explicit **Accept All / Reject Optional Cookies / Manage Preferences** controls.
- Non-essential analytics/functional storage stays off until explicit opt-in consent.
- Permanent **Cookie Settings** trigger included in the footer.
- Transactional enquiry processing separated strictly from unchecked optional marketing permission.
- Draft Privacy Notice includes Data Controller details (`Manchester Electrical & Co Ltd`, Co. No. `12340811`), lawful bases, internal data protection complaints handling (`admin@manchesterelectrics.com` in alignment with Data (Use and Access) Act expectations), and right to escalate to the ICO (`ico.org.uk`). *Must be reviewed against actual internal data retention practices before go-live.*

---

## 17. Legacy URL & Redirect Recommendations

| Legacy URL | Recommended Destination (301 on Production Launch) |
| :--- | :--- |
| `/ventilation-specialists/` | `/social-housing-associations/#ventilation` (or retain dedicated Phase 2 page) |
| `/double-pole-isolators/` | `/periodic-inspecting-and-testing/#double-pole-isolators` (or retain dedicated Phase 2 page) |
| `/contact-us/` (if present) | `/contact/` |
| `/about-us/` (if present) | `/about/` |
| `/privacy-policy/` & `/modern-slavery-policy/` | Retain dedicated WordPress legal pages linked in footer |

---

## 18. Performance Engineering Summary

- Zero heavy animation libraries (no GSAP/Framer Motion/Three.js), zero autoplay video, zero external image hotlinks, explicit image dimensions (`aspect-ratio` + `width`/`height`), `loading="eager"` + `fetchPriority="high"` strictly on LCP hero images and `loading="lazy"` below the fold, lightweight inline SVGs for technical diagrams.
- Note: Lighthouse lab metrics must be measured directly on the deployed production WordPress environment once hosted; no fabricated scores are claimed.

---

## 19. Outstanding Client Verification Items

Before authorising production launch, confirm with Manchester Electrical:
1. Current wording and review date of the live Privacy Policy (flagged as potentially expiring March 2026 in source brief).
2. Exact scope and wording of DNO authorisation for main cut-out removal (and whether any exclusivity phrasing such as "one of two contractors" is backed by current written DNO confirmation).
3. Approval to display client names (`MSV Housing`, `Irwell Valley Housing`) and attributed quotes from `Chris Topham`, `Adam Kidd`, and `Chris Rawcliffe`.
4. Provision of genuine Manchester Electrical engineer, fleet, or completed project photography to replace illustrative images where desired.
5. Approval of CRM selection (HubSpot Free / FluentCRM / Google Sheets interim log) and data retention schedules.

---

## 20. Final Quality Assurance Report (320px – 1920px)

- **Navigation & Routing**: All 5 primary routes (`/`, `/social-housing-associations/`, `/periodic-inspecting-and-testing/`, `/about/`, `/contact/`) + section anchors verified active with zero dead clicks.
- **Accessibility**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip-to-content link, single `<h1>` per page, `focus-visible` amber rings, Escape-key mobile drawer closure, native accordion/tab `aria-*` attributes, >= 44px touch targets, and `prefers-reduced-motion` support.
- **Responsiveness**: Tested against layout rules across `320px`, `375px`, `768px`, `1024px`, `1440px`, and `1920px` with zero horizontal overflow, clean single-row desktop navigation, and crisp typography scaling.
