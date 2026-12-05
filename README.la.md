# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 8.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Officina ad data tabularia in ipso navigatro visualiter exhibenda et analysanda.

**Applicatio viva:** https://chiuta.github.io/DataWeave/

![Imago ecrani](screenshot.en.png)

## Quid sit

DataWeave est applicatio HTML uno in file ad tabulas CSV, TSV, JSON et Excel (.xlsx) explorandas: tabulam, statisticam, diagrammata, tabulam pivotalem et correlationes. Destinata est, ut ipsa applicatio dicit, diurnariis, investigatoribus et magistris; data tua in instrumento tuo manent.

## Facultates

- Onerare trahendo fasciculum, "Elige fasciculum" vel "Adhaere data" (CSV, TSV, JSON); tres copiae demonstrativae: Iris (flores, classici 150 ordines), Urbes Europaeae, Venditiones menstruae.
- Tabulae distinctae: Tabula (ordinatio clicking ubique in cellula capitis vel Enter/Spatium in nomine), Statistica, Diagrammata, Pivot, Correlationes.
- Plura filtra ("+ Adde", "Omnia purga").
- Instrumenta datorum: duplicata tollere, spatia vacua circa textum abradere, columnam computatam, columnas ordinare et celare.
- Diagrammata: columnarum, lineae, dispersionis, histogramma, diagramma capsae et vibrissarum, tabula caloris, circuli; aggregationes (summa, medium, mediana, numerus, minimum, maximum, deviatio typica), color ex columna, Top-N, horizontaliter, notae valorum, acervatim.
- Regressio (linearis, logarithmica, exponentialis, potentialis, polynomialis gradus 2 et 3), intervalla fiduciae et praedictionis (90/95/99%), curva normalis, medium/mediana, medium mobile.
- Pivot cum ordinibus, columnis optativis, valore et aggregatione; exportatio CSV.
- Correlationes Pearson vel Spearman, cum exportatione SVG/PNG.
- "Serva sessionem" / "Onera sessionem"; exportatio statisticae, JSON, CSV; diagrammata ut SVG vel PNG.
- Columna computata cum operatoribus arithmeticis, comparationibus, operatore ternario et functionibus (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), sine `eval` aestimata.
- Thema clarum/obscurum (bulla ☾) et interfacies in 7 linguis: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Importatio Excel, `.xlsx` / `.xlsm` (8.1.0):** trahe vel elige libellum operis; prima tabula *visibilis* legitur, formulae ultimum valorem computatum ostendunt, dies e stilis cellularum cognoscuntur. Tota in navigatro legitur lectore compacto (ZIP per `DecompressionStream`, XML per `DOMParser`); nulla bibliotheca, nulla rete. Fasciculi verbo transitus muniti non sustinentur.
- **Excel vetus `.xls` (Excel 97-2003, BIFF8) (8.2.0):** legitur lectore OLE2/BIFF8 manu scripto (prima tabula visibilis, textus, numeri, RK, valores boolei, valores formularum in memoria repositi, dies e formis numerorum, systemata 1900/1904). **Non leguntur:** fasciculi verbo transitus cryptati (nuntius clarus), fasciculi BIFF2-5 (Excel 95 et antiquiores; nuntius clarus), tabulae macro/diagrammatum. Probatum tantum fasciculis a LibreOffice factis (filtrum `MS Excel 97`), **non fasciculis ab ipso Microsoft Excel scriptis**; casus cryptati/BIFF5 simulantur uno byte mutato (detectio tantum).
- **Parquet `.parquet` (8.2.0):** tabulae planae (sine indicibus/mappis/structuris), paginae datorum v1 et v2, codificationes PLAIN, dictionarium et RLE (boolei), compressio **non compressa, SNAPPY et GZIP**. Genera: boolei, int32/int64 (exacte, per BigInt), float/double, textus, dies, nota temporis (ms/µs/ns, in UTC ostensa), decimalis, INT96. **Non leguntur (nuntius clarus):** compressio ZSTD/LZ4/BROTLI/LZO, codificationes DELTA_* et BYTE_STREAM_SPLIT, columnae nidificatae, fasciculi cryptati. Probatum fasciculis a pyarrow 26 scriptis (non exitu Spark/DuckDB/Hive); totus fasciculus in memoriam legitur (sine fluxu).
- **Probatio celeritatis (8.1.0):** `tests/perf.test.mjs` CSV synthetica (8 columnae) in pagina generat et onerationem ac mutationem tabularum metitur. Cursus indicativus in vase communi 2 vCPU cum onere altissimo (onus medium ≈ 37, itaque haec sunt termini superiores; in machina tua itera): 50 000 ordines (2,4 MB) ≈ 7 s ad onerandum; 200 000 ordines (9,8 MB) ≈ 15 s; 500 000 ordines (24,9 MB) ≈ 32 s, cum memoria JS circa 290 MB; tabulae Statistica et Correlationes fere linearie cum ordinibus crescunt. **Analysis et deductio generum in filo principali fiunt (nondum Web Worker vel fluxus - in consilio)**, itaque pagina non respondet dum fasciculus magnus oneratur.
- Via celer in analysi numerorum (eventus identici, in 9 000 catenis probatione comprobati) et nota de `.xlsx` in zona deponendi.
- Exportatio diagrammatum ut SVG/PNG iam exstabat ("⬇ SVG" / "⬇ PNG").

## Novae facultates (7.2.0)

- **Quaestio in tabula secundum pertinentiam** (BM25, tolerantia errorum scribendi, diacriticis neglectis), cum tabula ordinationem manualem non habet; index "· secundum pertinentiam" ostendit. Ad 20000 ordines ad summum valet; supra hunc terminum vetus quaestio litteralis manet.
- **"Data personalia"**: cellulas visibiles localiter perscrutatur (e-mail, telephonum, IBAN, CNP, charta, IP, secreta; optione nomina/inscriptiones, cum multis falsis positivis), tabulam inventorum exhibet et CSV cum valoribus occultatis exportat (substitutio plena vel partialis). Eventus indicativi sunt: absentia inventi non praestat data nullas informationes personales continere.
- Moduli communes "fff-kit" includuntur (versio in pede paginae dialogum perspicuitatis aperit); applicatio nullo repositorio utitur, itaque dialogus tutelae nihil habet quod servet.
- Novi textus in 7 linguis interfaciei sunt; **versiones a locutoribus nativis non sunt probatae.**

## Manuale usus

1. Linguam ex menu linguarum elige.
2. Sub "Nova data" trahe fasciculum CSV/TSV/JSON, preme "Elige fasciculum" vel "Adhaere data" (deinde "Onera"); aliter, copiam demonstrativam elige.
3. In tabula Tabula ordinas clicking caput; "+ Adde" sub Filtris condicionem addit (Enter confirmat).
4. Sub "Instrumenta datorum" duplicata tollere, spatia vacua circa textum abradere, "+ Columnam computatam" creare vel columnas ordinare/celare potes.
5. In Diagrammatis genus, axes X et Y et aggregationem eligis, deinde optione regressionem vel intervalla; deprime per "⬇ SVG" / "⬇ PNG".
6. In Pivot ordines, columnas, valorem et aggregationem eligis, deinde "Exporta CSV".
7. In Correlationibus methodum eligis (Pearson vel Spearman).
8. "Serva sessionem" opus tuum in fasciculo servat, quod per "Onera sessionem" resumis.
9. Esc panelas apertas claudit (formula columnae, area inserendi, fenestra "De").

## Secretum et rete

- Applicatio `localStorage`, `sessionStorage` nec IndexedDB adhibet et nullas petitiones retis facit (nullum `fetch`, CDN vel scripta externa). Data onerata in memoria tractantur et renovatione paginae evanescunt, praeter ea quae per exportationes servas.
- Tantum nexus continet, click apertos, ad Buy Me a Coffee et chiuta.github.io.

## Localiter / sine rete currere

Deprime `index.html` et in navigatro aperi; interrete non eget.

## Historia / Index mutationum

### 8.2.0 — 2026-10-27
- Importatio Excel veteris `.xls` (BIFF8) et Parquet (tabulae planae; non compressa/Snappy/GZIP; PLAIN/dictionarium) lectoribus manu scriptis, sine bibliotheca; nuntii clari de iis quae non leguntur. Probationes: `tests/xls-parquet.test.mjs` (38 verificationes, exempla cum LibreOffice et pyarrow facta). Exportatio diagrammatum ad SVG/PNG iam exstabat.

### 8.1.0 — 2026-10-27
- Importatio Excel (`.xlsx`/`.xlsm`, prima tabula visibilis) lectore compacto sine dependentiis.
- Probatio celeritatis `tests/perf.test.mjs` cum numeris indicativis in README; via celer in analysi numerorum.
- Non factum: Parquet (in consilio), Web Worker / fluxus (in consilio), `.xls` vetus.
- Iam praesens: exportatio diagrammatum ad SVG/PNG. Nova probatio: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Commentarius reproducibilis** (nova tabula "Commentarius"): omne filtrum, "Duplicata tolle", "Spatia vacua abrade", columna computata, mutatio generis, celatio/ordinatio columnarum, ordinatio et pivot ut gradus notantur. Gradus inactivari, reordinari, emendari (valor filtri, formula) et deleri possunt, cum statim iterata exsecutione in datis oneratis.
- **Ad alium fasciculum applica…**: gradus in alio CSV/TSV/JSON iterum exsecutioni dantur (columnae nomine congruunt; gradus qui non valent praetermittuntur et explicantur). **Exportatio/importatio commentarii `.json`** (sine datis), **exportatio scripti JS** (Node 18+, sine dependentiis: functiones ipsius applicationis includit, itaque idem CSV praebet; pivot ad alterum CSV it) et **exportatio SQL** (catena CTE, PostgreSQL/vulgaris; formulae sine aequivalente SQL TODO notantur).
- Correctiones: exportationes CSV applicationis a `BOM` et commate incipiebant (columna capitis prima vacua); nunc solum `BOM`. "Duplicata tolle" nunc fontem crudum aequatum servat (mutatio generis columnae post deduplicationem valores falsos dabat).
- Termini: nullae coniunctiones inter fasciculos; textus fasciculi onerati in memoria paginae manet ad iteratas exsecutiones (non servatur).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: areae tactus et magnitudo textus minima
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterationes, tutela contra clickjacking
- 7.3.2 — 2026-10-22: **correctio**: copiae demonstrativae, specimina, exemplum inserendi, numeratores ordinum/columnarum vacui et tituli selectoris linguae nunc linguam electam sequuntur.
- 7.3.1 — 2026-10-22: **correctio**: titulus paginae nunc linguam electam sequitur.
### 7.3.3 — 2026-10-22
- Index "Data in memoria" iuxta informationem fasciculi (magnitudo textus oneratis; memoria JS tabulae in indicio, cum navigator eam refert), monitum pro fasciculis supra 50 MB et nuntius si lectio fasciculi deficit.
- In mobilibus: nullus textus infra 12 px et areae tactus saltem 24 px (WCAG 2.5.8).

### 7.2.0 — 14 Octobris 2026
- Quaestio in tabula secundum pertinentiam (FFF.search), ordinatione manuali servata.
- "Data personalia": perscrutatio localis et exportatio CSV occultata (FFF.pii).
- Moduli communes core, label, bundle, search, pii; novae probationes: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 Octobris 2026
- Versio et dies ultimae renovationis in applicatione ostenduntur (pes paginae).

### 7.1.3 — 11 Octobris 2026
- Copia demonstrativa Iris nunc classicos 150 ordines continet (antea 20).
- Ordinatio clicking ubique in cellula capitis excitatur (non solum in nomine), `aria-sort` habet et ex tabula clavium operatur; selector generis non ordinat.
- Correctio obliquitatis: formula correcta nunc deviationem typicam populationis in standardizatione adhibet (comprobata cum scipy `skew(bias=False)`).
- Deviatio typica "(n−1)" (exemplum) in omnibus 7 linguis notatur.
- CSP: `connect-src 'none'` (applicatio nullas omnino petitiones retis facit).

### 7.1.2 — 11 Octobris 2026
- Securitas: columna computata suo aestimatore expressionum utitur (sine `eval`/`new Function`); CSP iam non continet `'unsafe-eval'` et `'unsafe-inline'` pro scriptis (script-src per SHA-256 hash), et `worker-src` est `'none'`. Mos formularum exstantium idem est (in 25 expressionibus comprobatum).
- Formulae: novae functiones `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, constans `pi` et operator ternarius `a>b?x:y`, cum indicio renovato in omnibus 7 linguis.
- Accessibilitas: tabulae distinctae nunc tabula clavium navigari possunt (Tab, sagittae, Home/End, Enter/Spatium), cum muneribus ARIA `tablist`/`tab`/`tabpanel`.
- Impressio: stilus impressionis qui tantum panelam activam retinet.

### 7.1.1 — 11 Octobris 2026
- Accessibilitas: titulus h1, area principalis (main), tituli pro selectore linguae et bulla thematis, regio status pro nuntiis; verificatio axe sine violationibus.
- Tabula Correlationes: legenda explicativa et par columnarum fortissimum, in omnibus 7 linguis.
- Versio renovata ad v7.1.1.

## Licentia

MIT — vide fasciculum LICENSE

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf
