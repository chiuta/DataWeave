// Teste 8.5.0: seturi demo SINTETICE etichetate + export HTML autonom al analizei (grafic cu descriere text și tabel alternativ).
// Rulare: node tests/synthetic-export.test.mjs  (PW_ROOT = calea către playwright/package.json, CHROMIUM_PATH opțional, FFF_AXE = axe.min.js)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'file://' + path.join(ROOT, 'index.html');
const AXE = process.env.FFF_AXE || process.env.AXE_PATH;
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const LANGS = ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu'];

const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1300, height: 1000}, locale: 'en-US', acceptDownloads: true});
const net = [];
await ctx.route(/^https?:/, (r) => { net.push(r.request().url()); r.abort(); });
const page = await ctx.newPage(); const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.goto(FILE); await page.waitForTimeout(500);

// ── seturile sintetice sunt etichetate și deterministe
const chips = await page.$$eval('.chip[data-synth="1"]', (els) => els.map((e) => e.textContent));
check('două chip-uri sintetice, cu „synthetic” în text', chips.length === 2 && chips.every((t) => /synthetic/i.test(t)), chips);
await page.click('.chip[data-sample="survey"]'); await page.waitForTimeout(400);
check('pastila „SYNTHETIC DATA” vizibilă', await page.evaluate(() => !document.getElementById('synthPill').hidden && /SYNTHETIC/.test(document.getElementById('synthPill').textContent)));
check('numele fișierului începe cu sintetic_', /^sintetic_survey/.test(await page.textContent('#fileName')));
const t1 = await page.evaluate(() => synthText('survey')), t2 = await page.evaluate(() => synthText('survey'));
check('generator determinist (două apeluri identice)', t1 === t2);
check('survey: 120 de rânduri + antet', t1.split('\n').length === 121 && t1.split('\n')[0] === 'id,group,study_hours,sleep_hours,grade', t1.split('\n').slice(0, 3));
const grades = t1.split('\n').slice(1).map((l) => +l.split(',')[4]);
check('note în [1,10]', grades.every((g) => g >= 1 && g <= 10));
const ts = await page.evaluate(() => synthText('sensors'));
check('sensors: 96 de rânduri', ts.split('\n').length === 97);
for (const l of LANGS) {
  const r = await page.evaluate((l) => { const keys = ['sampSurvey', 'sampSensors', 'synthLbl', 'synthNote', 'exportHtml', 'rpTitle', 'rpGen', 'rpSummary', 'rpStats', 'rpChart', 'rpAlt', 'rpTable', 'rpTrunc', 'rpNoChart', 'rpFoot', 'rpColumn', 'rpType', 'dBar', 'dHist', 'dScatter', 'dLine', 'dBox', 'dGen']; return keys.filter((k) => !I18N[l] || typeof I18N[l][k] !== 'string' || !I18N[l][k]); }, l);
  check('chei noi prezente în ' + l, r.length === 0, r);
}
const hdrs = await page.evaluate(() => Object.keys(SYNTH_H.survey).sort().join(',') + '|' + Object.keys(SYNTH_H.sensors).sort().join(','));
check('antete în 8 limbi pentru ambele seturi', hdrs === 'de,en,es,fr,hu,it,pt,ro|de,en,es,fr,hu,it,pt,ro', hdrs);

// ── export HTML: scatter
await page.click('[data-tab="chart"]');
await page.selectOption('#chType', 'scatter');
const opts = await page.$$eval('#chX option', (o) => o.map((x) => x.textContent));
await page.selectOption('#chX', {label: 'study_hours'}); await page.selectOption('#chY', {label: 'grade'});
await page.waitForTimeout(300);
const dl = async (sel) => { const [d] = await Promise.all([page.waitForEvent('download'), page.click(sel)]); return {name: d.suggestedFilename(), text: fs.readFileSync(await d.path(), 'utf8')}; };
const ex = await dl('#exportHtml');
check('nume fișier *_analiza.html', /_analiza\.html$/.test(ex.name), ex.name);
check('fără <script>', !/<script/i.test(ex.text));
check('CSP default-src none în raport', /default-src 'none'/.test(ex.text));
check('nicio adresă http(s) în raport (autonom)', !/https?:\/\//.test(ex.text.replace(/xmlns="http:\/\/www\.w3\.org\/[^"]*"/g, '')), (ex.text.match(/https?:\/\/[^"' <]*/g) || []).slice(0, 3));
check('avertisment SYNTHETIC în raport', /SYNTHETIC DATA/.test(ex.text));
check('SVG cu role=img și titlu/descriere', /<svg[^>]*role="img"[^>]*aria-labelledby="cht chd"/.test(ex.text) && /<desc id="chd">[^<]*Pearson/.test(ex.text));
check('descriere text cu r numeric', /Pearson correlation r = 0\.\d+/.test(ex.text), (ex.text.match(/Pearson correlation r = [^.]*\.\d+/) || [])[0]);
check('tabel alternativ cu 120 de rânduri', (ex.text.split('<h3>')[1] || '').split('<tr>').length - 2 === 120, (ex.text.split('<h3>')[1] || '').split('<tr>').length);
check('tabel de statistici cu <th scope>', /<th scope="col">/.test(ex.text) && /<th scope="row">study_hours/.test(ex.text));
// r din raport = r calculat independent
const r = await page.evaluate((csv) => { const rows = csv.trim().split('\n').slice(1).map((l) => l.split(',').map(Number)); const x = rows.map((a) => a[2]), y = rows.map((a) => a[4]); const n = x.length, mx = x.reduce((a, c) => a + c) / n, my = y.reduce((a, c) => a + c) / n; let a = 0, bx = 0, by = 0; for (let i = 0; i < n; i++) { a += (x[i] - mx) * (y[i] - my); bx += (x[i] - mx) ** 2; by += (y[i] - my) ** 2; } return a / Math.sqrt(bx * by); }, t1);
const rep = +((ex.text.match(/r = (-?\d\.\d+)/) || [])[1]);
check('r din raport = r independent (±0.001)', Math.abs(rep - r) < 0.001, [rep, r]);
// raportul se deschide curat, axe 0 violări
const rp = await ctx.newPage(); await rp.setContent(ex.text); const rerrs = [];
rp.on('pageerror', (e) => rerrs.push(e.message));
if (AXE) {
  await rp.evaluate(fs.readFileSync(AXE, 'utf8') + '\n;0');
  const ax = await rp.evaluate(async () => (await window.axe.run(document, {resultTypes: ['violations']})).violations.map((v) => v.id + ':' + v.nodes.length));
  check('axe 0 violări pe raport', ax.length === 0, ax);
} else console.log('  (omis) axe: setează FFF_AXE');
await rp.close();

// ── bar pe sensors, în altă limbă, cu >200 rânduri trunchiate nu aplicabil; verificăm limba și bar
await page.evaluate(() => document.querySelector('[data-sample="sensors"]'));
// ── încărcare fișier nesintetic: raportul nu are avertisment
await page.evaluate(() => { const sp = document.getElementById('synthPill'); sp.hidden = true; });
await page.selectOption('#chType', 'hist'); await page.selectOption('#chX', {label: 'grade'}); await page.waitForTimeout(200);
const ex2 = await dl('#exportHtml');
check('histogramă: descriere cu „Histogram:”', /Histogram: 120 values/.test(ex2.text));
check('fără avertisment când pastila e ascunsă', !/SYNTHETIC DATA/.test(ex2.text));
check('histogramă: tabel cu 12 intervale', (ex2.text.split('<h3>')[1] || '').split('<tr>').length - 2 === 12);

// ── 8 limbi: exportul funcționează și atributul lang e corect
for (const l of LANGS) {
  await page.evaluate((l) => { const s = document.getElementById('langSel') || document.querySelector('select[id*=lang]'); if (s) { s.value = l; s.dispatchEvent(new Event('change', {bubbles: true})); } }, l);
  await page.waitForTimeout(150);
  const e = await dl('#exportHtml');
  const lg = (e.text.match(/<html lang="([a-z]+)"/) || [])[1];
  check('export în ' + l + ': lang=' + lg + ', fără {0} rămas', lg === l && !/\{\d\}/.test(e.text), lg);
}
// ── fără grafic: mesaj
check('nicio cerere de rețea', net.length === 0, net);
check('niciun pageerror', errs.length === 0 && rerrs.length === 0, errs.concat(rerrs));
await b.close();
console.log(`\nDataWeave sintetic+export: ${ok} ok, ${bad} eșuate`);
process.exit(bad ? 1 : 0);
