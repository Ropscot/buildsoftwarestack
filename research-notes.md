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

## 7. Buildxact

- **Slug:** buildxact · **Segments:** custom-home-builders, remodelers, general-contractors, specialty-trades
- **Pricing:** published. Confidence: **high** — vendor pricing page blocks bots; retrieved via Jina reader proxy 2026-12-31. Go $0/mo; Foundation $199/mo ($169/mo annual, $2,030/yr); Pro $399/mo ($339/mo annual, $4,070/yr); Master $599/mo ($509/mo annual, $6,110/yr); add-ons $99–$149/mo; 15% annual discount. Unlimited users on all paid plans.
- **Rating:** G2 4.4/5 from 41 reviews, via Wayback snapshot of g2.com/products/buildxact/reviews captured 2025-03-19 (65% 5-star, 29% 4-star, 4% 1-star); live G2 403-blocked.
- **Founded/HQ:** 2011 per vendor About page (LinkedIn says 2007 — conflict; vendor figure used); Melbourne VIC, Australia, with US office in Austin TX (careers page).
- **Affiliate:** **in-house partner program, no published commission.** `/affiliate-program` 404s; `/partners` redirects to `/us/partners` (a partner directory, not commission signup). No PartnerStack/FirstPromoter/ShareASale listing. → recorded as in-house program with unknown terms.
- **Sources (checked 2026-12-31):**
  - https://www.buildxact.com/us/pricing/ — full grid via Jina reader proxy (page blocks bots)
  - https://www.g2.com/products/buildxact/reviews — Wayback snapshot 2025-03-19: 4.4/41
  - https://www.buildxact.com/us/company/about/ — founded 2011, Australia
  - https://www.linkedin.com/company/buildxact/ — via Jina: Melbourne HQ; founded 2007 (conflict noted)
  - https://www.buildxact.com/us/ — homepage: segments, Blu AI, Home Depot integration
  - https://www.buildxact.com/us/company/careers/career-opportunities/ — Austin TX US office
  - https://www.buildxact.com/affiliate-program — 404
  - https://www.buildxact.com/partners — 404 → /us/partners directory

## 8. JobTread

- **Slug:** jobtread · **Segments:** custom-home-builders, remodelers, roofing, exterior, hardscape, general-contractors, commercial-gc, specialty-trades
- **Pricing:** published. Confidence: **high** — vendor pricing page. $199/mo + $20/mo per internal user; no contract or setup fees; free implementation, training, and support; 20% annual discount; 30-day money-back guarantee; tiered breaks after 10 users. USD.
- **Rating:** G2 5.0/5 from 96 reviews, via Wayback snapshot captured 2026-07-29 (97% 5-star). Note: G2's own pricing section shows a stale "$159.00 per user per year" — ignored in favor of the vendor page.
- **Founded/HQ:** 2019; 12750 Merit Dr #950, Dallas TX 75251 (About page).
- **Affiliate:** **yes — in-house referral program.** 10% commission on referred customer revenue for the first 12 months, paid quarterly. https://www.jobtread.com/referrals
- **Sources (checked 2026-12-31):**
  - https://www.jobtread.com/pricing — full pricing
  - https://www.g2.com/products/jobtread/reviews — Wayback snapshot 2026-07-29: 5.0/96
  - https://www.jobtread.com/about-us — segments, Dallas HQ address
  - https://www.linkedin.com/company/jobtread/ — via Jina: founded 2019
  - https://www.jobtread.com/referrals — referral program terms

## 9. BuildBook

- **Slug:** buildbook · **Segments:** custom-home-builders, remodelers
- **Pricing:** published. Confidence: **high** — vendor pricing page via Jina. Solo $79/mo annual ($99 monthly, 1 user); Team $149/mo annual ($179–$186 monthly, 2–9 users); Business from $249–$279/mo annual ($299–$349 monthly); $20/mo per user for 8+ users; 10-day trial, no credit card. Caveat: the page shows two slightly different Business-tier tables — the higher figure is used as the range top.
- **Rating:** **4.5 ESTIMATE** — no numeric G2/Capterra consensus retrievable: G2 listing has 0 reviews (Wayback 2026-08-07), Capterra/GetApp/Trustpilot all bot-blocked. Based on 2022 GetApp category leader + Capterra shortlist badges and consistent 5-star site testimonials. Conservative estimate, flagged in the data.
- **Founded/HQ:** 2018, New York NY (215 Park Ave S; LinkedIn, ~5 employees). Founders Carson Miller (CEO) + Ryan Miller. Legal entity Codefied Inc.; BuildBook LLC is a subsidiary of Housecall Pro (privacy policy). Terms governed by Colorado law.
- **Affiliate:** **none found.** No affiliate/partner page; no network listing. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://www.buildbook.com/pricing — via Jina: full grid
  - https://www.g2.com/products/buildbook/reviews — Wayback snapshot 2026-08-07: 0 reviews
  - https://www.buildbook.com/ — homepage: segments, 2022 GetApp/Capterra badges (images only)
  - https://www.buildbook.com/about-us — via Jina: founders, origin story
  - https://www.buildbook.com/buildbook-vs-coconstruct — via Jina: comparison page
  - https://www.buildbook.com/terms-of-use — via Jina: Codefied Inc., Colorado law
  - https://www.buildbook.com/privacy-policy — via Jina: Housecall Pro policy, subsidiary
  - https://www.linkedin.com/company/buildbookhq/ — via Jina: founded 2018, NYC
  - https://www.capterra.com/p/buildbook/ — Cloudflare 403
  - https://www.trustpilot.com/ — 403 bot verification
  - https://www.softwarefinder.com/software/buildbook — 404

## 10. Buildern

- **Slug:** buildern · **Segments:** custom-home-builders, remodelers, general-contractors, commercial-gc, specialty-trades
- **Pricing:** published. Confidence: **high** — vendor pricing page. Starter $260/mo ($3,120/yr, 2 users, 5 AI credits); Pro $440/mo ($5,280/yr, 4 users, 10 AI credits); Advanced $800/mo ($9,600/yr, 4 users, 250 AI credits); Enterprise custom. +$100/mo per extra office user; field/sub/vendor/client users free. 20% annual savings; 7-day trial. Onboarding fees: Essential $2,000 / Growth $3,500 / Premium from $5,000.
- **Rating:** **4.7 ESTIMATE** — no numeric G2/Capterra consensus retrievable (no Wayback snapshots of the reviews page; Capterra bot-blocked). Based on the site's "highly rated in G2 & Capterra" claim plus four Software Finder 2026 award badges (Best Features / Best Support / Best Value / Easiest to Use). Flagged in the data.
- **Founded/HQ:** 2021; 450 North Brand Blvd., Suite 600, Glendale CA 91203 (terms page); 11–50 employees (LinkedIn).
- **Affiliate:** **none found.** No affiliate/partner page; no network listing. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://www.buildern.com/ — homepage: pricing, features, rating claim
  - https://www.buildern.com/pricing — full grid + onboarding fees
  - https://www.buildern.com/about-us — company facts
  - https://www.buildern.com/solutions/home-builder-software — via Jina: feature list
  - https://www.buildern.com/solutions/general-contractor-software — via Jina: "mostly residential" focus
  - https://www.linkedin.com/company/buildern/ — via Jina: founded 2021, Glendale CA
  - https://www.buildern.com/terms-and-conditions — HQ address, California law
  - https://www.buildern.com/icons/bagdes/Bagde01.svg — Software Finder 2026 award badges (no numeric scores)
  - https://www.capterra.com/p/buildern/ — Cloudflare 403
  - https://www.softwarefinder.com/software/buildern — 404 (title tag renders slug, body 404)
  - https://www.ploy.ai/software/buildern — 404

## 11. Knowify

- **Slug:** knowify · **Segments:** electrical, plumbing, painting, remodelers, roofing, commercial-gc, specialty-trades
- **Pricing:** published. Confidence: **high** — live vendor pricing page. Core $99/mo (1 user, +$29/mo per additional user); Advanced $329/mo (up to 10 users); Enterprise custom. Service Pro add-on $99/mo. Flat-rate tiers, annual billing basis.
- **Rating:** G2 4.5/5 from 107 reviews, via Wayback snapshot timestamp 20261128194236 (Nov 2026).
- **Founded/HQ:** 2012, New York City (founders Daniel de Roulet Jr. and Marc Visent; NYC phone +1 212 on About page).
- **Affiliate:** **none found.** Four searches ("Knowify affiliate program", "Knowify partner program commission", "knowify partnerstack OR knowify partners referral", "site:partnerstack.com knowify") returned only knowify.com properties. The "Certified Advisor" track is a services/implementation certification, not a referral commission. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://knowify.com/pricing/ — live pricing page
  - https://knowify.com/about/ — founders, NYC, trades pages
  - https://web.archive.org/web/20261128194236/https://www.g2.com/products/knowify/reviews — 4.5/107
  - Bing searches ×4 — affiliate/partner program discovery (all negative)

## 12. Simpro

- **Slug:** simpro · **Segments:** electrical, plumbing, specialty-trades
- **Pricing:** quote-based, `starting: null`. Confidence: **low** — no published dollar figures anywhere; Wayback snapshot of the pricing page confirms "Request Pricing" only. Third-party estimate of ~$100–$200/user/mo is **unverified** (flagged in the data). ~3-month average implementation; 45 integrations.
- **Rating:** G2 4.1/5 from 528 reviews, via Wayback snapshot of g2.com/products/simpro/reviews (Nov 2026).
- **Founded/HQ:** 2002, Brisbane, Australia. Acquired by BigChange (UK field-service platform) in October 2024 — product continues under the Simpro brand.
- **Affiliate:** **yes — Simpro Partner Program.** 10% referral commission (20% at the top tier), paid as referral fees or subscription discounts; managed through the Allbound partner portal. https://www.simprogroup.com/partners
- **Sources (checked 2026-12-31):**
  - https://web.archive.org/web/2026/https://www.simpro.com/pricing/ — quote-based, no figures
  - https://web.archive.org/web/2026/https://www.g2.com/products/simpro/reviews — 4.1/528, implementation/integration stats
  - https://www.simprogroup.com/partners — partner program: 10%/20%, Allbound portal
  - Bing search — "simpro partner program referral commission"

## 13. Projul

- **Slug:** projul · **Segments:** general-contractors, custom-home-builders, remodelers, commercial-gc, electrical, plumbing, roofing, painting, hardscape, specialty-trades
- **Pricing:** published. Confidence: **high** — live vendor pricing page. Flat-rate annual tiers: Starter $199/mo (3 users), Core $399/mo (10 users), Core+ $599/mo (20 users), Pro $1,199/mo (unlimited users + AI features).
- **Rating:** **4.9 site-claimed** — displayed on projul.com's own pricing page (G2 Winter 2027 badges); Capterra 4.7 also site-claimed. A Wayback availability check for g2.com/products/projul/reviews returned no snapshots, so no independent verification exists. Flagged in the data.
- **Founded/HQ:** born Oct 2019 by Kurt Clayson (ex-general contractor); v1.0 July 2020; HQ moved to St. George UT March 2021; 5,000+ customers claimed.
- **Affiliate:** **yes — in-house program.** Uncapped commission per referral, free to join, apply via form + meeting. No commission % or cookie window published. https://projul.com/affiliate-program/
- **Sources (checked 2026-12-31):**
  - https://projul.com/pricing/ — live pricing page, rating badges, St. George UT address
  - https://projul.com/affiliate-program/ — affiliate program page
  - https://projul.com/about/our-story/ — founder story, HQ history
  - http://archive.org/wayback/available?url=g2.com/products/projul/reviews&timestamp=2026 — no snapshots exist

## 14. BuildOps

- **Slug:** buildops · **Segments:** commercial-gc, electrical, plumbing, specialty-trades
- **Pricing:** quote-based, `starting: null`. Confidence: **medium** — no public dollar figures; product/plan structure verified from the vendor site and third-party coverage, but actual price unverified until quoted. Commercial MEP-focused platform.
- **Rating:** G2 4.1/5 from 177 reviews, via Wayback snapshot 20261117050707 (90×5★, 67×4★, 13×3★, 3×2★, 4×1★).
- **Founded/HQ:** 2018, Los Angeles CA (Alok Chanani + Steve Chew); $127M Series C led by Meritech; 500+ employees; 1,500+ commercial contractors claimed on homepage.
- **Affiliate:** **none found.** Homepage, About, Community, and Support pages checked — no affiliate program. The "Certified Partner" program is a channel/services track, not commission-based. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://www.buildops.com/ — product overview, no pricing
  - https://www.buildops.com/about — founders, funding, LA HQ
  - https://www.buildops.com/community — checked for affiliate program (none)
  - https://www.buildops.com/support — no affiliate references
  - http://web.archive.org/web/20261117050707/https://www.g2.com/products/buildops/reviews — 4.1/177

## 15. ProLine

- **Slug:** proline · **Segments:** roofing, exterior
- **Pricing:** published. Confidence: **high** — vendor pricing page. GOOD $497/mo, BETTER $797/mo, BEST $1,697/mo — each tier includes 3 seats; PRO Credits included; feature breakdown by tier. Website is useproline.com (proline.app is the app domain).
- **Rating:** **0 — no reviews yet.** G2 listing exists (g2.com/products/proline/reviews, last updated Nov 27, 2026) but has 0 reviews; not listed on Capterra. Rating recorded as 0 to signal "no reviews," not "bad."
- **Founded/HQ:** 2021, Atlanta GA (LinkedIn company page, 46 employees).
- **Affiliate:** **none found.** No affiliate program on the marketing homepage or pricing page. → `affiliate: null`.
- **Sources (checked 2026-12-31):**
  - https://useproline.com/ — homepage: product claims, no review badges, no affiliate
  - https://useproline.com/pricing — full tier grid
  - https://www.linkedin.com/company/proline — Atlanta GA, founded 2021, 46 employees
  - https://www.g2.com/products/proline/reviews — listing exists, 0 reviews
  - https://new.proline.app/terms-of-service — app terms

## 16. Roofr

- **Slug:** roofr · **Segments:** roofing, exterior
- **Pricing:** published. Confidence: **high** — vendor pricing page. Starter $0/mo free (unlimited users; measurement reports $19 each, ESX reports $12 each); Measure+ $109/mo; Essentials $249/mo; Scale $349/mo (most popular — adds crew management, QuickBooks sync, role-based permissions). Unlimited users on every plan including free. Measurement reports are pay-per-report on top of any plan ($19 on Starter, $13 on paid plans). Add-ons: Instant Estimator $125–$149/mo, Roofr Sites (beta) $85–$99/mo, AI Receptionist (beta) $85–$99/mo. Month-to-month or annual (~15% cheaper); credit card only; data export on cancellation. **Oddity flagged:** the page shows Measure+ at $109/mo monthly but $209/mo on the annual toggle — likely a measurement-delivery-time switch rather than a true price, unverified.
- **Rating:** **4.7 vendor-claimed** — displayed on roofr.com; no independent G2/Capterra consensus retrievable during this window. Flagged in the data.
- **Founded/HQ:** 2016, YC S17; founded by Richard Nelson (3rd-generation roofer, CEO) + Kevin Redman. HQ listed as Toronto, ON, Canada — **flagged** (US-heavy marketing; not independently confirmed).
- **Affiliate:** **advertised, terms unknown.** A referral/affiliate link appears in the site footer but points to a `href="#"` placeholder; no public terms, commission schedule, or signup URL found anywhere. → recorded as an advertised program with unknown terms (not null, but not a real signup either).
- **Sources (checked 2026-12-31):**
  - https://roofr.com/pricing — full grid, add-ons, annual toggle oddity
  - https://roofr.com/ — footer affiliate link (placeholder href), rating claim
  - Web searches — affiliate program terms (none found), HQ confirmation (unconfirmed)

---

## Dropped / added vendors

- **None dropped, none added.** All 16 researched vendors are alive with active products. Total: **16**.
- **CoConstruct** — acquired by Buildertrend (2022) but the product is alive; currently in the "final phase" of migration into Buildertrend. Kept, with the migration context in the verdict/notes.
- **BuildBook** — subsidiary of Housecall Pro (legal entity Codefied Inc.); product alive and shipping.
- **Simpro** — acquired by BigChange (Oct 2024); product continues under the Simpro brand.

## Affiliate program summary (7 of 16)

| Vendor | Program | Commission | Cookie |
|---|---|---|---|
| JobNimbus | PartnerStack referral | $300 flat per referral | 45-day payout window |
| Contractor Foreman | PartnerStack (tiers) | $150/demo + 20%/15%/10% | 90 days |
| Buildxact | In-house partner program | unknown (no published terms) | unknown |
| JobTread | In-house referral | 10% of revenue, first 12 months, paid quarterly | n/a |
| Simpro | Simpro Partner Program (Allbound) | 10% (20% top tier) | n/a |
| Projul | In-house | uncapped per referral, % unpublished | unpublished |
| Roofr | Advertised in footer only | unknown (placeholder link) | unknown |

Null (9): Buildertrend (dead program, historical only), Houzz Pro, CoConstruct, Procore, BuildBook, Buildern, Knowify, BuildOps, ProLine.

## Flags & open questions

1. **Estimated ratings:** BuildBook 4.5 and Buildern 4.7 are estimates (no numeric review consensus retrievable). Projul 4.9 and Roofr 4.7 are site-claimed. ProLine 0 = no reviews yet, not a bad score.
2. **Simpro pricing** is the weakest data point: quote-based with zero public figures; the ~$100–$200/user/mo third-party estimate is unverified.
3. **BuildOps** quote-based with no public numbers — structure verified, price unverified until quoted.
4. **Roofr:** Toronto HQ flag (US-heavy marketing); Measure+ $109 monthly vs $209 annual-toggle oddity; footer affiliate link is a placeholder.
5. **Buildxact founding year:** vendor About says 2011, LinkedIn says 2007 — vendor figure used.
6. **CoConstruct** is mid-migration into Buildertrend — buyers should ask both vendors about the transition timeline.
7. **JobTread's G2 pricing section** shows a stale "$159.00 per user per year" — vendor pricing page ($199/mo + $20/user/mo) used instead.
8. **Search environment:** Bing-backed web search was degraded for much of the session; Jina reader proxy and Wayback snapshots were the reliable fallbacks for bot-blocked pages (G2/Capterra/GetApp/Buildxact/BuildBook).