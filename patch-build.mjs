// One-shot copy adaptation: trades/field-service -> construction PM.
// Every replacement asserts its expected match count.
// NOTE: \${ escapes are literal in the output (they belong to build.mjs templates).
import { readFileSync, writeFileSync } from "node:fs";

const F = new URL("./build.mjs", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
let s = readFileSync(F, "utf8");

const R = [];
const rep = (oldS, newS, n = 1) => R.push({ oldS, newS, n });

// ---- header / email box ----
rep(`<h3 style="margin:0 0 6px">Field Service Software Price Watch</h3>`,
    `<h3 style="margin:0 0 6px">Construction Software Price Watch</h3>`);
rep(`the deals trades owners actually use`,
    `the deals builders actually use`);

// ---- nav / logo / footer ----
rep(`["/best/", "Best by Trade"]`, `["/best/", "Best by Segment"]`);
rep(`TradeSoftware<span>Stack</span>`, `BuildSoftware<span>Stack</span>`);
rep(`Independent comparisons of field service software for trades.`,
    `Independent comparisons of construction management software for builders and trades.`);

// ---- hero ----
rep(`<h1>Field Service Software for Trades,<br>Compared Without the Sales Pitch</h1>`,
    `<h1>Construction Software for Builders,<br>Compared Without the Sales Pitch</h1>`);
rep(`<p class="sub">Jobber vs Housecall Pro vs ServiceTitan vs everyone else. Real pricing, real trade-offs, and a cost calculator that tells you what you'll actually pay — for HVAC, plumbing, electrical, roofing, lawn care, cleaning, pest control, handyman, junk removal, pressure washing, restoration, and more.</p>`,
    `<p class="sub">\${top.slice(0, 3).map(v => v.name).join(" vs ")} vs everyone else. Real pricing, real trade-offs, and a cost calculator that tells you what you'll actually pay — for \${trades.slice(0, 6).map(t => t.name.toLowerCase()).join(", ")}, and more.</p>`);
rep(`Browse by Trade</a>`, `Browse by Segment</a>`);

// ---- index sections ----
rep(`<h2>Top Picks by Trade</h2>`, `<h2>Top Picks by Segment</h2>`);
rep(`Every trade buys different software.`, `Every segment buys different software.`);
rep(`the platforms trades owners ask about most`, `the platforms builders ask about most`);
rep(`trade-specific notes instead of generic feature lists`, `segment-specific notes instead of generic feature lists`);
rep(`title: "BuildSoftwareStack — Field Service Software Compared for Trades",`,
    `title: "BuildSoftwareStack — Construction Software Compared for Builders",`);
rep("desc: `Independent comparisons of Jobber, Housecall Pro, ServiceTitan, Workiz and \${vendors.length - 4} more field service platforms. Real pricing, trade-by-trade picks, and a cost calculator.`,",
    "desc: `Independent comparisons of \${top.slice(0, 3).map(v => v.name).join(\", \")} and \${vendors.length - 3} more construction platforms. Real pricing, segment-by-segment picks, and a cost calculator.`,");
rep(`description: "Field service software comparisons for trades"`,
    `description: "Construction software comparisons for builders and trades"`);

// ---- best-by-trade pages ----
rep("desc: `The best field service software for \${t.name.toLowerCase()} contractors: \${list.slice(0, 3).map(v => v.name).join(\", \")} and more, ranked with real pricing and trade-specific notes.`,",
    "desc: `The best construction software for \${t.name.toLowerCase()}: \${list.slice(0, 3).map(v => v.name).join(\", \")} and more, ranked with real pricing and segment-specific notes.`,");

// ---- vendor pages ----
rep(`<h2>\${esc(v.name)} by Trade</h2>`, `<h2>\${esc(v.name)} by Segment</h2>`);
rep("desc: `\${v.name} review for trades: \${v.pricing.range} pricing, feature breakdown, pros and cons, and which \${v.trades.slice(0, 3).map(t => tradeName[t]).join(\", \")} contractors it fits best.`,",
    "desc: `\${v.name} review: \${v.pricing.range} pricing, feature breakdown, pros and cons, and the segments it fits best (\${v.trades.slice(0, 3).map(t => tradeName[t]).join(\", \")}).`,");
rep(`\${esc(tradeName[ts] || ts)} contractors</h3>`, `\${esc(tradeName[ts] || ts)}</h3>`);

// ---- vendor index ----
rep(`<h1>All Field Service Software, Ranked</h1>`, `<h1>All Construction Software, Ranked</h1>`);
rep(`with pricing and the trades it serves`, `with pricing and the segments it serves`);
rep("title: `All Field Service Software for Trades (\${vendors.length} Compared)`,",
    "title: `All Construction Software for Builders (\${vendors.length} Compared)`,");
rep(`desc: "Every field service management platform we compare, ranked by rating with real pricing: Jobber, Housecall Pro, ServiceTitan, Workiz, and more.",`,
    "desc: `Every construction management platform we compare, ranked by rating with real pricing: \${top.slice(0, 3).map(v => v.name).join(\", \")}, and more.`,");

// ---- vs pages ----
rep(`Both serve \${esc(stNames)} contractors. Here's where they actually differ`,
    `Both serve \${esc(stNames)} — here's where they actually differ`);
rep(`Honest Comparison for Trades (2026)`, `Honest Comparison for Builders (2026)`);
rep("fit for \${stNames.toLowerCase()} contractors.\`", "fit for teams serving \${stNames.toLowerCase()}.\`");
rep(`for trades contractors.`, `for construction teams.`);

// ---- calculator ----
rep(`<h1>Field Service Software Cost Calculator</h1>`, `<h1>Construction Software Cost Calculator</h1>`);
rep(`your team size, trade, and must-haves`, `your team size, segment, and must-haves`);
rep(`<label for="c-trade">Your trade</label>`, `<label for="c-trade">Your segment</label>`);
rep(`<label><input type="checkbox" id="f-online" value="online booking"> Online booking</label>
<label><input type="checkbox" id="f-dispatch" value="dispatch"> Dispatch board</label>
<label><input type="checkbox" id="f-inventory" value="inventory"> Inventory / POs</label>
<label><input type="checkbox" id="f-phone" value="phone"> AI phone answering</label>
<label><input type="checkbox" id="f-route" value="route"> Route planning</label>
<label><input type="checkbox" id="f-estimate" value="estimate"> Estimating / job costing</label>
<label><input type="checkbox" id="f-membership" value="membership"> Memberships / recurring</label>
<label><input type="checkbox" id="f-report" value="report"> Deep reporting</label>`,
    `<label><input type="checkbox" id="f-schedule" value="scheduling"> Scheduling</label>
<label><input type="checkbox" id="f-sub" value="subcontractors"> Subcontractor management</label>
<label><input type="checkbox" id="f-materials" value="materials"> Materials / procurement</label>
<label><input type="checkbox" id="f-docs" value="documents"> Document management</label>
<label><input type="checkbox" id="f-punch" value="punchlist"> Punch list</label>
<label><input type="checkbox" id="f-drawings" value="drawings"> Drawings / RFIs</label>
<label><input type="checkbox" id="f-estimate" value="estimate"> Estimating / job costing</label>
<label><input type="checkbox" id="f-report" value="report"> Deep reporting</label>`);
rep(`const FEATURE_MAP = {
  "online booking": ["online booking", "booking"],
  "dispatch": ["dispatch"],
  "inventory": ["inventory", "purchase orders", "po"],
  "phone": ["ai phone", "answering", "phone"],
  "route": ["route"],
  "estimate": ["estimating", "job costing", "takeoff"],
  "membership": ["membership", "recurring"],
  "report": ["reporting", "report"]
};`,
    `const FEATURE_MAP = {
  "scheduling": ["scheduling", "schedule"],
  "subcontractors": ["subcontractor", "submittal", "sub management"],
  "materials": ["materials", "procurement", "purchase orders", "inventory"],
  "documents": ["document", "plans", "file sharing"],
  "punchlist": ["punch list", "punchlist"],
  "drawings": ["drawings", "rfi", "blueprint"],
  "estimate": ["estimating", "job costing", "takeoff", "bidding"],
  "report": ["reporting", "report"]
};`);
rep(`title: "Field Service Software Cost Calculator — What You'll Actually Pay",`,
    `title: "Construction Software Cost Calculator — What You'll Actually Pay",`);
rep(`desc: "Enter team size, trade, and must-have features. Get ranked software picks and a monthly cost estimate for Jobber, Housecall Pro, ServiceTitan, and 10 more platforms.",`,
    "desc: `Enter team size, segment, and must-have features. Get ranked software picks and a monthly cost estimate for \${top.slice(0, 3).map(v => v.name).join(\", \")}, and \${vendors.length - 3} more platforms.`,");

// ---- about / disclosure ----
rep(`<p class="lede">Field service software comparison pages are written by one of three people: the vendor's own marketing team, an affiliate chasing a commission, or an AI summarizing all of the above. Trades owners can't tell which is which, and the differences between Jobber ($29/mo) and ServiceTitan (quote-only, five figures a year) matter more than most purchase decisions a contractor makes.</p>`,
    `<p class="lede">Construction software comparison pages are written by one of three people: the vendor's own marketing team, an affiliate chasing a commission, or an AI summarizing all of the above. Builders can't tell which is which, and the differences between a \$99/mo tool and a quote-only platform that runs five figures a year matter more than most purchase decisions a contractor makes.</p>`);
rep(`<li>Trade-specific notes, because HVAC software and lawn care software are not the same product.</li>`,
    `<li>Segment-specific notes, because GC software and remodeler software are not the same product.</li>`);
rep(`compares field service software: pricing sources`, `compares construction software: pricing sources`);
rep(`BuildSoftwareStack participates in affiliate programs run by some of the software vendors we review (Jobber, Housecall Pro, Workiz, and others). When you click`,
    `BuildSoftwareStack participates in affiliate programs run by some of the software vendors we review. When you click`);

// ---- best index ----
rep(`<h1>Best Field Service Software by Trade</h1>`, `<h1>Best Construction Software by Segment</h1>`);
rep(`\${trades.length} trades, \${trades.length} rankings. Pick yours.`, `\${trades.length} segments, \${trades.length} rankings. Pick yours.`);
rep(`title: "Best Field Service Software by Trade (2026)",`, `title: "Best Construction Software by Segment (2026)",`);
rep("desc: `Ranked field service software picks for \${trades.map(t => t.name.toLowerCase()).join(\", \")} contractors.`,",
    "desc: `Ranked construction software picks for \${trades.map(t => t.name.toLowerCase()).join(\", \")}.`,");
rep(`{ label: "Best by Trade" }`, `{ label: "Best by Segment" }`);

// ---- guides ----
rep(`honest buying advice for trades software`, `honest buying advice for construction software`);
rep(`title: "Field Service Software Guides & Buying Advice (2026)",`, `title: "Construction Software Guides & Buying Advice (2026)",`);
rep(`buying advice for field service software — written for trades contractors, not software vendors.`,
    `buying advice for construction software — written for builders and trades, not software vendors.`);

// ---- alternatives ----
rep(`cover the same trades\${v.trades.length`, `cover the same segments\${v.trades.length`);
rep(`Not sure which trade you're shopping for? Browse <a href="\${SITE}/best/">best software by trade</a> instead.`,
    `Not sure which segment you're shopping for? Browse <a href="\${SITE}/best/">best software by segment</a> instead.`);
rep("desc: `Looking for \${v.name} alternatives? \${rivals.length} field service tools that cover the same trades, ranked by rating with real starting prices — no fluff.`,",
    "desc: `Looking for \${v.name} alternatives? \${rivals.length} construction tools that cover the same segments, ranked by rating with real starting prices — no fluff.`,");

// ---- for/{trade}/{vendor} pages ----
rep(`› <a href="\${SITE}/for/">For Trades</a> ›`, `› <a href="\${SITE}/for/">By Segment</a> ›`);
rep(`<h1>\${esc(v.name)} for \${tradeName[t.slug]} Contractors</h1>`, `<h1>\${esc(v.name)} for \${tradeName[t.slug]}</h1>`);
rep(`<h2>Why \${tradeName[t.slug].toLowerCase()} contractors pick it</h2>`, `<h2>Why \${tradeName[t.slug]} pick it</h2>`);
rep(`<h2>Strengths for this trade</h2>`, `<h2>Strengths for this segment</h2>`);
rep(`Trade roundup: <a href="\${SITE}/best/\${t.slug}.html">`, `Segment roundup: <a href="\${SITE}/best/\${t.slug}.html">`);
rep("title: `\${v.name} for \${tradeName[t.slug]} Contractors — Fit, Pricing, Alternatives`,",
    "title: `\${v.name} for \${tradeName[t.slug]} — Fit, Pricing, Alternatives`,");
rep("desc: `\${v.name} for \${tradeName[t.slug].toLowerCase()} contractors: strengths, watch-outs, pricing from \${v.pricing.starting}, and the other tools that cover \${tradeName[t.slug].toLowerCase()} work.`,",
    "desc: `\${v.name} for \${tradeName[t.slug].toLowerCase()}: strengths, watch-outs, pricing from \${v.pricing.starting}, and the other tools that cover \${tradeName[t.slug].toLowerCase()} work.`,");

// ---- QuickBooks pages ----
rep(`some trades bill through QuickBooks only`, `some crews bill through QuickBooks only`);
rep(`these cover similar trades with native sync`, `these cover similar segments with native sync`);

// ---- section indexes ----
rep(`title: "Field Service Software Alternatives — Every Tool Compared",`,
    `title: "Construction Software Alternatives — Every Tool Compared",`);
rep(`desc: "Alternatives to Jobber, ServiceTitan, Housecall Pro and 16 more field service tools — ranked by rating with real starting prices.",`,
    "desc: `Alternatives to \${top.slice(0, 3).map(v => v.name).join(\", \")} and \${vendors.length - 3} more construction tools — ranked by rating with real starting prices.`,");
rep(`title: "Field Service Software Pricing — What Each Tool Costs",`,
    `title: "Construction Software Pricing — What Each Tool Costs",`);
rep(`desc: "Starting prices and real cost ranges for 19 field service software tools — Jobber, Housecall Pro, ServiceTitan and more.",`,
    "desc: `Starting prices and real cost ranges for \${vendors.length} construction software tools — \${top.slice(0, 3).map(v => v.name).join(\", \")} and more.`,");
rep(`title: "QuickBooks Integrations for Field Service Software",`,
    `title: "QuickBooks Integrations for Construction Software",`);
rep(`Which field service tools sync with QuickBooks natively`, `Which construction tools sync with QuickBooks natively`);
rep(`title: "Field Service Software by Trade — Tool by Tool",`,
    `title: "Construction Software by Segment — Tool by Tool",`);
rep(`desc: "Every tool reviewed, broken down by trade: HVAC, plumbing, electrical, roofing, landscaping and 12 more.",`,
    "desc: `Every tool reviewed, broken down by segment: \${trades.slice(0, 6).map(t => t.name.toLowerCase()).join(\", \")} and more.`,");
rep(`<h1>Software for Your Trade, Tool by Tool</h1><p class="sub">Pick your trade, then the tool you're considering`,
    `<h1>Software for Your Segment, Tool by Tool</h1><p class="sub">Pick your segment, then the tool you're considering`);

// ---- apply ----
const CRLF = s.includes("\r\n");
const norm = (x) => (CRLF ? x.replace(/\n/g, "\r\n") : x);
let fails = 0;
for (const { oldS, newS, n } of R) {
  const o = norm(oldS), w = norm(newS);
  const count = s.split(o).length - 1;
  if (count !== n) {
    fails++;
    console.log(`FAIL (${count} found, expected ${n}): ${oldS.slice(0, 90)}`);
  } else {
    s = s.split(o).join(w);
  }
}
if (fails) { console.log(`\n${fails} failed — nothing written.`); process.exit(1); }
writeFileSync(F, s);
console.log(`OK — ${R.length} replacements applied.`);