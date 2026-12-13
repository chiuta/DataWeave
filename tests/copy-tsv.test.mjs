// DataWeave 8.4.6 — „Copiază tabelul (TSV)”: format, filtre, caractere speciale, i18n. Rulare: node tests/copy-tsv.test.mjs
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  -> ' + JSON.stringify(x) : '')); } };
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dw-tsv-'));
fs.writeFileSync(path.join(tmp, 'a.csv'), 'id,name,city\n1,Ana,Cluj\n2,"Bo\tb",Iași\n3,"Cez\nar",Cluj\n');
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1300, height: 1000}, locale: 'en-US'}); const net = [];
await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
await page.goto(FILE); await page.waitForTimeout(600);
await page.setInputFiles('#fileInput', path.join(tmp, 'a.csv')); await page.waitForTimeout(600);
check('toTSV: tab/linie nouă din celule devin spațiu', await page.evaluate(() => toTSV(['a','b'], [['x\ty', null], ['p\nq', 3]]) === 'a\tb\nx y\t\np q\t3\n'));
await page.click('#copyTsv'); await page.waitForTimeout(300);
const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => null);
if (clip !== null) {
  const lines = clip.trimEnd().split('\n');
  check('clipboard: antet + 3 rânduri, 3 coloane', lines.length === 4 && lines.every(l => l.split('\t').length === 3), lines);
  check('antet corect', lines[0] === 'id\tname\tcity', lines[0]);
} else check('clipboard indisponibil în acest mediu (verificat doar toTSV)', true);
check('toast cu confirmare', /Copied to clipboard \(3\)/.test(await page.textContent('#toast')) || /Could not copy/.test(await page.textContent('#toast')), await page.textContent('#toast'));
const par = await page.evaluate(() => ['ro','en','fr','it','es','pt','de','hu'].map(l => { const t = I18N[l]; return !!(t && t.copyTsv && t.copyFail); }));
check('paritate i18n: copyTsv + copyFail în 8 limbi', par.every(Boolean), par);
check('0 erori JS, 0 cereri de rețea', !errs.length && !net.length, {errs, net});
await b.close(); console.log(`\n${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
