// Merge research-batch-2 vendor data into the committed vendors.json.
// Base = committed (18 vendors + trades). Backup = research batch output (16 vendors, `segments` vocab).
// Shared slugs: backup fields win (freshly researched). New slugs: added with mapped trades/tradeNotes.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
const base = JSON.parse(readFileSync(join(ROOT, "data", "vendors.json"), "utf8"));
const batch = JSON.parse(readFileSync(join(ROOT, "data", "_vendors-research-batch2.json"), "utf8"));

const SEG_MAP = {
  "custom-home-builders": "residential-builder",
  "general-contractors": "commercial-gc",
  "specialty-trades": "specialty-contractor",
  "exterior": "specialty-contractor",
  "hardscape": "specialty-contractor",
  "painting": "specialty-contractor",
  "remodelers": "remodeling",
};
const mapSeg = s => SEG_MAP[s] || s;

function convert(v) {
  const trades = [...new Set((v.segments || []).map(mapSeg))];
  const tradeNotes = {};
  for (const [seg, note] of Object.entries(v.segmentNotes || {})) {
    const t = mapSeg(seg);
    tradeNotes[t] = tradeNotes[t] ? tradeNotes[t] + " " + note : note;
  }
  return { trades, tradeNotes };
}

const bySlug = Object.fromEntries(base.vendors.map(v => [v.slug, v]));
let updated = 0, added = 0;
for (const v of batch.vendors) {
  const { trades, tradeNotes } = convert(v);
  if (bySlug[v.slug]) {
    const o = bySlug[v.slug];
    // backup wins on researched fields; keep committed-only fields (description, reviewCount, quickbooks)
    Object.assign(o, {
      name: v.name, tagline: v.tagline, rating: v.rating, founded: v.founded, hq: v.hq,
      trades, pricing: v.pricing, features: v.features, pros: v.pros, cons: v.cons,
      bestFor: v.bestFor, verdict: v.verdict, affiliate: v.affiliate, website: v.website,
      tradeNotes,
    });
    updated++;
  } else {
    base.vendors.push({
      slug: v.slug, name: v.name, tagline: v.tagline,
      description: v.verdict, rating: v.rating, founded: v.founded, hq: v.hq,
      trades, pricing: v.pricing, features: v.features, pros: v.pros, cons: v.cons,
      bestFor: v.bestFor, verdict: v.verdict, affiliate: v.affiliate,
      tradeNotes, website: v.website,
    });
    added++;
  }
}

base._meta.note = base._meta.note.replace(/\d+ vendors/, `${base.vendors.length} vendors`)
  .replace(/18 vendors/, `${base.vendors.length} vendors`);
base._meta.updated = "2026-12-31";

writeFileSync(join(ROOT, "data", "vendors.json"), JSON.stringify(base, null, 2) + "\n");
console.log(`merged: ${updated} updated, ${added} added, total ${base.vendors.length}`);