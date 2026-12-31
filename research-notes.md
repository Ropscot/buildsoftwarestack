# BuildSoftwareStack.com — Research Notes

Construction project management software comparison — vendor research log.
Sibling site: tradesoftwarestack.com (same pipeline, JSON-driven static pages).

- **Research date:** 2026-12-31 (all sources checked this date unless noted)
- **Data file:** `data/vendors.json`
- **Method:** vendor pricing page first (web_fetch); 403/blocked → G2/Capterra pricing pages → Wayback snapshots → recent review articles. Every source URL recorded below with date checked. No invented numbers — anything unverified is flagged "unverified" in the data or here.
- **Rating policy:** defensible G2/Capterra consensus; source noted per vendor below. G2/Capterra/GetApp live pages were heavily Cloudflare-blocked during this research window; Wayback snapshots were the reliable fallback.
- **Search environment caveat:** web search (Bing-backed) was degraded/blocked for much of the session — generic "contractor" results, captcha walls on DuckDuckGo/Mojeek, and vendor-domain bias on several queries. Direct fetches and Wayback CDX were used as cross-checks.

---

## 1. Buildertrend

- **Slug:** buildertrend · **Segments:** custom-home-builders, remodelers
- **Pricing:** quote-based, `starting: null`. Confidence: **high** for the model (vendor site + G2 agree), but **no published dollar figure exists anywhere** — any specific number circulating (e.g. ~$400–500/mo) is unverified. Unlimited users, all features included, ~10% off annual promo.
- **Rating:** 4.3/5 G2 (229 reviews) via Wayback snapshot 2026-08-06; live G2 403-blocked. Capterra/GetApp Cloudflare-blocked. Vendor demo-gate modal claims "4.5 stars / 5,000 reviews" blended (vendor-claimed). History: G2 4.2 (157 reviews) Jun 2025 → 4.3 (229) Aug 2026, trending up.
- **Founded/HQ:** 2006, Omaha NE (About page founding story; 402-area-code phone in 2019 footer).
- **Affiliate:** **none found.** `/affiliates/`, `/partner-program/`, `/partners/` all 404 as of 2026-12-31; site search empty; no PartnerStack/FirstPromoter/ShareASale listing. Historical evidence of a past program: Wayback 2019 snapshot of `/affiliates/`, 2017 affiliate banner image, 2019 `/partners/` page. → `affiliate: null` (dead program, historical only).
- **Alive:** yes — active product updates through Dec 2026, CODiE 2025 winner, 1M+ users in 100+ countries per vendor FAQ.
- **Sources (checked 2026-12-31):**
  - https://buildertrend.com/pricing/ — 200; custom quote, unlimited users, no dollar figures
  - https://buildertrend.com/construction-software-pricing/ — pricing guide, custom quote CTA
  - https://buildertrend.com/about/ — founding story, Omaha
  - http://web.archive.org/web/20260806171804/https://www.g2.com/products/buildertrend/reviews — 4.3/229
  - http://web.archive.org/web/20250612054003/https://www.g2.com/products/buildertrend/pricing — "no pricing provided", $$$$$ perceived cost, 9% avg discount
  - https://www.g2.com/products/buildertrend/reviews — 403-blocked
  - https://www.capterra.com/p/130059/Buildertrend/ — Cloudflare-blocked
  - http://web.archive.org/web/20190718195027/https://buildertrend.com/affiliates/ — historical affiliate page
  - http://web.archive.org/web/20170313155221/https://buildertrend.com/images/affiliate-banner.jpg — historical
  - http://web.archive.org/web/20191018/https://www.buildertrend.com/partners/ — historical
  - https://buildertrend.com/affiliates/ — 404 as of 2026-12-31

## 2. Houzz Pro

- **Slug:** houzz-pro · **Segments:** remodelers, custom-home-builders
- **Pricing:** published. Pro $249/mo, Teams $399/mo, Enterprise custom. Confidence: **high** (vendor page structured data). Plan structure repackaged between mid-2025 and late 2026: G2 Jun 2025 snapshot shows Starter/Essential/Ultimate ($59–$179+); current page shows Pro/Teams/Enterprise — a significant price increase for existing tiers. The $399 Teams figure from the research lead is verified.
- **Rating:** 4.3/5 Capterra (1,026 reviews) via April 2025 archived snapshot. Supporting: G2 3.8/5 (15 reviews, Jun 2025 snapshot); App Store 4.65/5 (5,107 ratings).
- **Founded/HQ:** Houzz founded 2009, Palo Alto CA; Houzz Pro launched circa 2019–2020 as the SaaS pivot.
- **Affiliate:** **none found.** No partner/affiliate links in pricing page footer or site nav, no PartnerStack listing, no search results. → `affiliate: null`.
- **Alive:** yes — app updated Dec 2026 (c 2026 Houzz Inc.). Note: Houzz shuttered the Shop Houzz consumer marketplace May 2026 but continues investing in Pro.
- **Sources (checked 2026-12-31):**
  - https://www.houzz.com/houzz-pro/pricing — 200; Pro/Teams/Enterprise
  - http://web.archive.org/web/20250612053949/https://www.g2.com/products/houzz-pro/pricing — old plan structure
  - http://web.archive.org/web/20250408185144/https://www.capterra.com/p/199689/Houzz-Pro/ — 4.3/1,026
  - https://itunes.apple.com/lookup?id=1488002482 — App Store rating
  - https://www.smartcustomer.com/reviews/houzz.com — supporting
  - https://pro.houzz.com/houzz-pro/houzz-pro-reviews — vendor reviews page
  - https://en.wikipedia.org/wiki/Houzz — company history

## 3. JobNimbus

- **Slug:** jobnimbus · **Segments:** roofing, exterior, specialty-trades
- **Pricing:** quote-based, `starting: null`. Confidence: **medium** — plan tiers (Essentials ≤3 users / Pro ≤10 / Premium ≤19 / Enterprise 20+) confirmed on vendor pricing page, but no dollar figures published; third-party figures could not be independently verified (search returned almost exclusively jobnimbus.com results; DDG/Mojeek captcha-walled). 14-day trial.
- **Rating:** 4.6/5 Capterra (480+ reviews) as stated on JobNimbus's own pricing page; G2/Capterra profile pages Cloudflare-blocked at fetch time. Vendor also displays G2 Winter 2026 Leader badges (Construction Management, Small Business Construction PM, Easiest Admin Roofing) + 4.8/5 App Store (13,000+ reviews).
- **Founded/HQ:** 2013 (vendor About page; original lead said ~2011 — About page figure used), Lehi UT (privacy policy legal address: 3451 Triumph Blvd Suite 650, Lehi, UT 84043).
- **Affiliate:** **yes — PartnerStack referral program.** $300 flat referral payout, 45-day payout window. Signup: https://dash.partnerstack.com/application?company=jobnimbus&group=referralpartner
- **Alive:** yes and independent — PE-backed (Mainsail Partners 2020, Sumeru Equity Partners 2024, $330M) but still operating its own product; expanding beyond roofing into a full contractor platform (Marketing Suite, ContractorBoost.ai, Data Share, Analytics AI).
- **Sources (checked 2026-12-31):**
  - https://www.jobnimbus.com/pricing — plan tiers, Capterra rating claim
  - https://www.jobnimbus.com/referrals — referral program
  - https://www.jobnimbus.com/partners — partners page
  - https://www.jobnimbus.com/about — founded 2013, founders
  - https://www.jobnimbus.com/privacy-policy — Lehi UT address
  - https://www.jobnimbus.com/contact — no address listed
  - https://www.g2.com/products/jobnimbus/pricing — blocked
  - https://www.g2.com/products/jobnimbus/reviews — blocked
  - https://www.capterra.com/p/151532/JobNimbus/ — blocked
  - https://www.trustradius.com/products/jobnimbus/reviews — supporting
  - https://www.pcmag.com/reviews/jobnimbus — supporting
  - https://roofr.com/blog/jobnimbus-pricing/ — competitor pricing article
  - https://dash.partnerstack.com/application?company=jobnimbus&group=referralpartner — affiliate signup

## 4. CoConstruct

- **Slug:** coconstruct · **Segments:** custom-home-builders, remodelers
- **Pricing:** quote-based, `starting: null`. Confidence: **medium** — no vendor-published pricing; $199 (Active) / $399 (Plus) flat-monthly tiers verified via ContractorsAndBuilders (Mar 2026) and consistent with G2's $99–$399 range, but CoConstruct has since moved to quote-based/custom pricing during the Buildertrend migration.
- **Rating:** Capterra 4.7/5 (270 reviews); G2 4.2/5 (190 reviews) — per contractorsandbuilders.com ratings table (verified 2026-03-13); G2/Capterra pages block direct fetch.
- **Founded/HQ:** 2005, Charlottesville VA (per Buildertrend's own acquisition press release — corrections vs. original leads: not ~2004, not Austin TX).
- **Acquisition:** acquired by Buildertrend — press release dated Feb 24, 2021, blog post Nov 23, 2021 (ContractorsAndBuilders says "2022" — use 2021). Product alive and still sold/supported during migration; homepage says transition is "entering its final phase" with no public sunset date; customers keep historical data access (per JobTread's Jun 2026 announcement).
- **Affiliate:** **none found.** CoConstruct partners page lists certified consulting/implementation partners (Builder Funnel, Builders GoTo, Construction Leading Edge) with paid pro-services, not referral commissions. → `affiliate: null`.
- **Bonus:** CoConstruct acquired CBUSA (homebuilder group purchasing org) Oct 2020, which came along in the Buildertrend deal.
- **Sources (checked 2026-12-31):**
  - https://www.coconstruct.com/ — homepage, migration status
  - https://www.coconstruct.com/resources/partners — implementation partners only
  - https://www.projectmanager.com/blog/what-is-coconstruct — background
  - https://buildertrend.com/buildertrend-vs-coconstruct/ — comparison
  - https://buildertrend.com/construction-software-pricing/ — pricing context
  - https://ressiosoftware.com/blog/coconstruct-pricing — pricing history
  - https://www.contractorsandbuilders.com/pricing/coconstruct/ — $199/$399 tiers, ratings table (Mar 2026)
  - https://www.g2.com/products/coconstruct/pricing — blocked
  - https://www.capterra.com/p/146272/CoConstruct/ — blocked
  - https://www.trustradius.com/products/coconstruct/reviews — supporting
  - https://buildertrend.com/blog/acquisition-coconstruct-software/ — acquisition
  - https://buildertrend.com/press-releases/coconstruct-acquisition/ — acquisition date

## 5. Procore

- **Slug:** procore · **Segments:** commercial-gc, general-contractors
- **Pricing:** quote-based, `starting: null`, ACV-based. Confidence: **medium-high** — vendor publishes nothing, but multiple independent 2026 sources (OneCrew, CostBench/Vendr) agree on the ACV model and $15k–$80k/yr ranges for small-to-mid GCs; small-GC floor commonly cited ~$15k–$30k/yr.
- **Rating:** G2 4.6/5 (4,709 reviews) shown on Procore's own pricing page footer; Capterra/Software Advice 4.5/5 (2,738 reviews) per footer badges (both profile pages 403-blocked).
- **Founded/HQ:** 2002, Santa Barbara CA; public company (NASDAQ: PCOR); ~3M users across 3M+ projects.
- **Affiliate:** **none found.** Large partner ecosystem (Strategic/Solution/Technology partners + App Marketplace with 500+ apps) but no public affiliate program — exact-phrase searches returned only Procore's own pages; no PartnerStack/FirstPromoter/ShareASale listing. Partner program is for software vendors and services firms, not commission-based referrers. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://www.procore.com/pricing — ACV model, footer rating badges
  - https://getonecrew.com/post/procore-pricing — independent pricing ranges
  - https://costbench.com/software/construction-management/procore/ — independent pricing ranges
  - https://www.procore.com/partners — partner ecosystem (not affiliate)
  - https://g2.com/products/procore/pricing — 403-blocked
  - https://www.softwareadvice.com/construction-management/procore-profile/ — 403-blocked

## 6. Contractor Foreman

- **Slug:** contractor-foreman · **Segments:** general-contractors, specialty-trades, remodelers
- **Pricing:** published. Confidence: **high** — verified on vendor pricing page 2026-12-31. Annual billing: Basic $49/mo (1 user, $588/yr), Standard $105/mo (up to 3 users), Plus $166/mo (up to 8 users, most popular), Pro $221/mo (up to 15 users), Unlimited $332/mo (unlimited users, free setup). Monthly billing (Standard and up only): $139/$199/$279/$399. 30-day free trial + 100-day money-back guarantee.
- **Rating:** G2 4.5/5 (cited across 2026 review coverage; G2 page bot-blocked); Capterra also 4.5/5 with 1,000+ verified reviews.
- **Founded/HQ:** 2017 (vendor press page; some third-party profiles say 2015–2016 — vendor figure used), Forest City NC (828 area code matches).
- **Affiliate:** **yes — PartnerStack program, live page found at /affiliates/.** Tier 1: $150 per qualified demo + 20% commission; Tier 2: $150 per demo + 15%; Tier 3 (review/comparison/coupon sites): 10%. Annual plans pay once on first payment; monthly plans pay per payment up to 12 months; no commission on renewals. Cookie: 90 days from last click (restarted by each new click). Payout via PartnerStack monthly after 30-day validation. Signup: https://contractorforeman.partnerstack.com/ (terms: /affiliates/terms-and-conditions/). Note: `/partners/` is integrations-only and `/affiliate-program/` 404s — the program lives at `/affiliates/`.
- **Alive:** yes — monthly feature updates, 2026 award run (Gartner Digital Markets Leader, TrustRadius Buyer's Choice, Capterra Shortlist). Stripe payments 2.9% + $0.30; Xero integration lands December 2026.
- **Sources (checked 2026-12-31):**
  - https://contractorforeman.com/plans/ — full pricing grid
  - https://contractorforeman.com/affiliates/ — affiliate program page (PartnerStack, tiers, 90-day cookie)
  - https://contractorforeman.com/partners/ — integrations-only partners page
  - https://contractorforeman.com/about/ — founded 2017, Forest City NC
  - https://contractorforeman.com/press-releases/ — founding year citation
  - https://contractorforeman.com/affiliate-program/ — 404 (dead URL variant)

---

## 7–16. Second research batch (Buildxact, JobTread, BuildBook, Buildern, Knowify, Simpro, Projul, BuildOps, ProLine, Roofr)

_(notes to be completed from the recovery workflow results)_