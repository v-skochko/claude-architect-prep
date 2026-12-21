#!/usr/bin/env node
// Checks the practice exam bank in data/exam/*.js.
// Usage: node tools/lint-bank.js [--guide path/to/guide.txt]
// With --guide it also flags 8-word sequences shared with the guide text (copied wording).

const fs = require("fs");
const path = require("path");

const DOMAINS = ["D1", "D2", "D3", "D4", "D5"];
const CODES = ["P", "SU", "O", "SY", "DP", "WS", "WM", "TM", "UC", "FB", "MA", "SC", "XT", "OP", "H", "BU", "CV", "AG", "NX", "MC", "WK"];
const COGNITIVE = ["diagnosis", "tradeoff", "first_step", "evaluate_proposal", "recall"];
const CRITERIA = ["most_effective", "first_step", "root_cause", "most_maintainable", "where_to_configure", "best_recovery", "evaluate_proposal", "under_constraint"];
const BANNED = [/all of the above/i, /none of the above/i, /\boption [A-D]\b/, /\banswer [A-D]\b/];

const dir = path.join(__dirname, "..", "data", "exam");
const guideArg = process.argv.indexOf("--guide");
const guideText = guideArg > 0 ? fs.readFileSync(process.argv[guideArg + 1], "utf8") : null;

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
const hasCyr = s => /[\u0400-\u04FF]/.test(String(s || ""));

function bilingual(where, obj, field) {
  if (!obj || typeof obj !== "object") { err(where, `${field} missing`); return; }
  if (!obj.en || !String(obj.en).trim()) err(where, `${field}.en empty`);
  if (!obj.uk || !String(obj.uk).trim()) err(where, `${field}.uk empty`);
  if (obj.en && hasCyr(obj.en)) err(where, `${field}.en contains Cyrillic`);
  if (obj.uk && !hasCyr(obj.uk)) err(where, `${field}.uk has no Cyrillic`);
  for (const re of BANNED) if (re.test(obj.en || "")) err(where, `${field}.en matches ${re}`);
}

function shingles(text, n) {
  const w = String(text).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
  const out = new Set();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
}
const guideShingles = guideText ? shingles(guideText, 8) : null;

const files = fs.readdirSync(dir).filter(f => /^s\d+\.js$/.test(f)).sort();
global.window = {};
const seenIds = new Set();
const summary = [];
const bank = [];

for (const f of files) {
  window.EXAM_BANK = [];
  try {
    delete require.cache[require.resolve(path.join(dir, f))];
    require(path.join(dir, f));
  } catch (e) {
    err(f, `does not load: ${e.message}`);
    continue;
  }
  if (window.EXAM_BANK.length !== 1) { err(f, `expected 1 pack, got ${window.EXAM_BANK.length}`); continue; }
  const pack = window.EXAM_BANK[0];
  const sc = pack.scenario || {};
  if (!/^S\d$/.test(sc.id || "")) err(f, "scenario.id invalid");
  bilingual(`${f} scenario`, sc.title, "title");
  bilingual(`${f} scenario`, sc.text, "text");
  const scWords = words(sc.text && sc.text.en);
  if (scWords < 90 || scWords > 200) warn(`${f} scenario`, `text has ${scWords} words (90-200)`);

  const dom = {};
  const crit = {};
  let keyLongest = 0;
  let nx = 0;
  let near = 0;
  let evidence = 0;
  for (const it of pack.items || []) {
    const w = `${f} ${it.id}`;
    bank.push(it);
    if (!it.id || seenIds.has(it.id)) err(w, "missing or duplicate id");
    seenIds.add(it.id);
    if (!String(it.id).startsWith(`${sc.id}-`)) warn(w, "id does not start with the scenario id");
    if (!DOMAINS.includes(it.domain)) err(w, `domain ${it.domain}`);
    if (!/^[1-5]\.[1-7]$/.test(it.ts || "")) err(w, `ts ${it.ts}`);
    else if (`D${it.ts[0]}` !== it.domain) err(w, `ts ${it.ts} belongs to D${it.ts[0]}, not ${it.domain}`);
    if (!COGNITIVE.includes(it.cognitive)) err(w, `cognitive ${it.cognitive}`);
    if (!CRITERIA.includes(it.criterion)) err(w, `criterion ${it.criterion}`);
    dom[it.domain] = (dom[it.domain] || 0) + 1;
    crit[it.criterion] = (crit[it.criterion] || 0) + 1;

    bilingual(w, it.stem, "stem");
    bilingual(w, it.explanation, "explanation");
    if (it.drift !== null && it.drift !== undefined) bilingual(w, it.drift, "drift");
    const sw = words(it.stem && it.stem.en);
    if (sw < 40 || sw > 130) warn(w, `stem has ${sw} words (40-130)`);
    if (/\d/.test((it.stem && it.stem.en) || "")) evidence++;
    if (!Array.isArray(it.refs) || !it.refs.length || it.refs.some(r => !/^https:\/\//.test(r))) warn(w, "refs missing or not https");

    const opts = it.options || [];
    if (opts.length !== 4) err(w, `${opts.length} options`);
    const keys = opts.filter(o => o.key);
    if (keys.length !== 1) err(w, `${keys.length} keys`);
    if (opts[0] && !opts[0].key) warn(w, "key is not first");
    const nearCount = opts.filter(o => !o.key && o.near).length;
    if (nearCount !== 1) warn(w, `${nearCount} near-miss distractors`);
    near += nearCount;
    const lens = [];
    opts.forEach((o, i) => {
      const ow = `${w} opt${i + 1}`;
      bilingual(ow, o.text, "text");
      bilingual(ow, o.why, "why");
      if (o.key && o.code) err(ow, "key has a distractor code");
      if (!o.key && !CODES.includes(o.code)) err(ow, `code ${o.code}`);
      if (!o.key && o.code === "NX") {
        nx++;
        if (it.cognitive !== "recall") warn(ow, "NX outside a recall item");
      }
      const n = words(o.text && o.text.en);
      lens.push(n);
      if (n < 6 || n > 50) warn(ow, `option has ${n} words`);
    });
    if (lens.length === 4) {
      const max = Math.max(...lens);
      const min = Math.min(...lens);
      if (min > 0 && max > 2 * min) warn(w, `longest option ${max} words is more than twice the shortest ${min}`);
      const keyIdx = opts.findIndex(o => o.key);
      if (keyIdx >= 0 && lens[keyIdx] === max && lens.filter(x => x === max).length === 1) keyLongest++;
    }

    if (guideShingles) {
      const texts = [it.stem && it.stem.en, it.explanation && it.explanation.en, ...opts.map(o => o.text && o.text.en)];
      for (const s of shingles(texts.join(" "), 8)) {
        if (guideShingles.has(s)) { warn(w, `shares wording with the guide: "${s}"`); break; }
      }
    }
  }
  const n = (pack.items || []).length;
  const keyLongestMax = Math.max(4, Math.round(n * 0.25));
  const nxMax = Math.max(2, Math.ceil(n / 15));
  if (keyLongest > keyLongestMax) warn(f, `key is the single longest option in ${keyLongest} items (max ${keyLongestMax})`);
  if (nx > nxMax) warn(f, `${nx} NX distractors (max ${nxMax})`);
  summary.push(`${f} ${sc.id}: ${n} items | ${DOMAINS.map(d => `${d}:${dom[d] || 0}`).join(" ")} | key longest ${keyLongest} | NX ${nx} | near ${near} | stems with numbers ${evidence}\n    ${Object.entries(crit).map(([k, v]) => `${k}:${v}`).join(" ")}`);
}

// Near-duplicates across the whole bank: similar stems, or keys that give the same answer.
function jaccard(x, y) {
  let inter = 0;
  for (const v of x) if (y.has(v)) inter++;
  return inter / ((x.size + y.size - inter) || 1);
}
const stemSh = bank.map(it => shingles(it.stem && it.stem.en, 3));
const keySh = bank.map(it => {
  const k = (it.options || []).find(o => o.key);
  return shingles(k && k.text && k.text.en, 2);
});
for (let i = 0; i < bank.length; i++) {
  for (let j = i + 1; j < bank.length; j++) {
    const js = jaccard(stemSh[i], stemSh[j]);
    if (js >= 0.2) warn(`${bank[i].id} ~ ${bank[j].id}`, `stems look alike (${js.toFixed(2)})`);
    const jk = jaccard(keySh[i], keySh[j]);
    if (jk >= 0.3) warn(`${bank[i].id} ~ ${bank[j].id}`, `keys give a similar answer (${jk.toFixed(2)}); make sure they test different decisions`);
  }
}

console.log(summary.join("\n"));
console.log(`\nTotal items: ${seenIds.size}`);
if (warnings.length) console.log(`\nWarnings (${warnings.length}):\n  ${warnings.join("\n  ")}`);
if (errors.length) {
  console.log(`\nErrors (${errors.length}):\n  ${errors.join("\n  ")}`);
  process.exit(1);
}
console.log("\nNo errors.");
