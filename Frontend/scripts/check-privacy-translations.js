// Checks the privacy notice translations in src/site/privacy/notices against the English files:
// every language has every file, the same structure (keys, list lengths, table sizes), no empty or untranslated
// text, and the grievance email address kept. Usage: node scripts/check-privacy-translations.js [lang ...]
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, '..', 'src', 'site', 'privacy', 'notices');
const EMAIL = 'grievance@resolutecorp.in';
const FILES = fs.readdirSync(path.join(DIR, 'en')).filter((f) => f.endsWith('.json'));
const langs = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(DIR).filter((d) => d !== 'en' && fs.statSync(path.join(DIR, d)).isDirectory());

// English text that may stay as it is in a translation (acronyms, the email address, list letters).
const MAY_STAY = (s) => /^[\s\d().,:;/–—-]*$/.test(s) || /^(RCBPL|DPDP|DPDPA|V?\d+(\.\d+)?)$/.test(s.trim()) || s.trim() === EMAIL;

function compare(en, tr, where, problems) {
  if (typeof en === 'string') {
    if (typeof tr !== 'string') return problems.push(`${where}: expected text`);
    if (!tr.trim()) return problems.push(`${where}: empty`);
    if (tr === en && !MAY_STAY(en)) problems.push(`${where}: not translated`);
    const count = (s) => s.split(EMAIL).length - 1;
    if (count(en) !== count(tr)) problems.push(`${where}: grievance email appears ${count(tr)} time(s), English has ${count(en)}`);
    return;
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(tr)) return problems.push(`${where}: expected a list`);
    if (tr.length !== en.length) problems.push(`${where}: ${tr.length} items, English has ${en.length}`);
    en.forEach((item, i) => tr[i] !== undefined && compare(item, tr[i], `${where}[${i}]`, problems));
    return;
  }
  if (en && typeof en === 'object') {
    if (!tr || typeof tr !== 'object' || Array.isArray(tr)) return problems.push(`${where}: expected an object`);
    const a = Object.keys(en).sort().join(), b = Object.keys(tr).sort().join();
    if (a !== b) problems.push(`${where}: keys [${Object.keys(tr)}], English has [${Object.keys(en)}]`);
    Object.keys(en).forEach((k) => k in tr && compare(en[k], tr[k], `${where}.${k}`, problems));
  }
}

let failed = 0;
for (const lang of langs) {
  const problems = [];
  for (const file of FILES) {
    const p = path.join(DIR, lang, file);
    if (!fs.existsSync(p)) { problems.push(`${file}: missing`); continue; }
    let tr;
    try { tr = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { problems.push(`${file}: invalid JSON (${e.message})`); continue; }
    compare(JSON.parse(fs.readFileSync(path.join(DIR, 'en', file), 'utf8')), tr, file, problems);
  }
  if (problems.length) failed++;
  console.log(`${lang}: ${problems.length ? `${problems.length} problem(s)\n  ${problems.slice(0, 30).join('\n  ')}` : 'OK'}`);
}
process.exit(failed ? 1 : 0);
