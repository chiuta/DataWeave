# DataWeave

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 8.4.3 · **Ankaramutni nevo-kerdipe:** 2026-11-22

**Statusi:** stabilo · **Offline:** sasto

Čhibja e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atelieri vaś te dikhes ai te analizines e datura andar tabele, tela andre browseri.

**Aplikacia live:** https://chiuta.github.io/DataWeave/

![Screenshot](screenshot.en.png)

## So si

DataWeave si jekh aplikacia HTML andre jekh fișieri vaś te cirdel e fișierura CSV, TSV, JSON ai Excel (.xlsx): tabela, statistica, grafice, tabela pivot ai korelacie. Si kerdi, sar vakerel i aplikacia korkori, vaś jurnalișți, cercetători ai themeskere sikavne; ćire datura ačhon pe ćiro aparatu.

## Funkcie

- Lićarel e fișierura cirdindoj len, "Alosar fișieri" vaj "Thav datura" (CSV, TSV, JSON); trin demo setura vaś datura: Iris (luludja, o klasiko 150 rânduri), Europakere foruri, Masekane bikinimata.
- E tab-urja Tabela (sortiripe klikindoj kaj kaj pe celula e capuluj vaj Enter/Space pe anav), Statistica, Grafice, Pivot, Korelacie.
- Buteder filtre ("+ Thav", "Našav sa").
- Instrumentura vaś datura: kiravel e dublurja, kiravel e spațiurja, kolonă kalkulime, nevo rindo ai garavipe e kolonengo.
- Grafice: stâlpuri, linia, dispersie, histograma, box plot, heatmap, pie; agregacie (suma, medio, mediana, numeri, minimum, maximum, devijacia standard), kolori pal kolonă, Top-N, orizontalo, etichete e valoriengere, stivuime.
- Regresia (linearo, logaritmiko, eksponencialo, putere, polinom e gradoski 2 ai 3), intervale e încrederiake ai prognozake (90/95/99%), kurba normală, medio/mediana, medio mobil.
- Pivot e rândurenca, opcionale kolonenca, valoreja ai agregacieja; eksporto CSV.
- Korelacie Pearson vaj Spearman, e eksportoja SVG/PNG.
- "Garav sesiuni" / "Lićar sesiuni"; eksporto e statisticake, JSON, CSV; grafice sar SVG vaj PNG.
- Kolonă kalkulime e operatorenca aritmetike, comparacie, ternaro ai funkcie (sqrt, log, log10, abs, round, floor, ceil, min, max, pow, exp, sin, cos, pi), evaluime bi `eval`.
- Tema ćhindi/kalo (butonea ☾) ai interfaci pe 7 čhibja: English, Română, Français, Italiano, Español, Português, Deutsch.
- **Importo Excel, `.xlsx` / `.xlsm` (8.1.0):** ćhiv vaj alosar jekh registru; si cirdino o primo foi *dikhlo*, e formule sikaven i kotor valoarea kalkulimi, e datura si identificime pal stilurja e celulengere. Si cirdino sasto andre browseri jekhe kompakto cititoreja (ZIP prin `DecompressionStream`, XML prin `DOMParser`); bi bibliotecă, bi rețeaua. E fișierura protejime e parolaja našti si ptrdine.
- **O purano Excel `.xls` (Excel 97-2003, BIFF8) (8.2.0):** si cirdino jekhe cititoreja OLE2/BIFF8 kerdo pe vast (o primo foi dikhlo, tekst, numere, RK, booleane, valori formulenge ţinime, datura pal formaturja e numerenge, sistemurja 1900/1904). **Našti si cirdine:** fișierura kriptime e parolaja (mesaji sasto), fișierura BIFF2-5 (Excel 95 ai majpurane; mesaji sasto), foi e makroengere/graficonengere. Probime numai e fișierurencar kerde andar LibreOffice (filtri `MS Excel 97`), **na e fișierurencar kerde korkori andar Microsoft Excel**; e kazurja kriptime/BIFF5 si simulime phagindoj jekh bajt (numai detektia).
- **Parquet `.parquet` (8.2.0):** tabele plate (bi liste/mape/strukture), pagini e datenge v1 ai v2, kodifikacie PLAIN, dictionar ai RLE (booleane), kompresia **bi kompresia, SNAPPY ai GZIP**. Tipurja: booleane, int32/int64 (exakt, prin BigInt), float/double, tekst, data, timestamp (ms/µs/ns, sikado andre UTC), decimal, INT96. **Našti si cirdine (mesaji sasto):** kompresia ZSTD/LZ4/BROTLI/LZO, kodifikacie DELTA_* ai BYTE_STREAM_SPLIT, kolone ciklime, fișierura kriptime. Probime fișierurencar kerde e pyarrow 26 (na e rezultatenca andar Spark/DuckDB/Hive); sasto o fișieri si cirdino andre memoria (bi streaming).
- **Test vaś performansa (8.1.0):** `tests/perf.test.mjs` kerel CSV-urja sintetike (8 kolone) pe foi ai maschurel o lićaripe ai o paruvipe e tab-urjengo. Rularipe indikativo pe jekh kontejneri kotorime e 2 vCPU e bari încărcare (load average ≈ 37, so si limite e zurale; ker-le nevo pe ćiro kompjuteri): 50,000 rândurja (2.4 MB) ≈ 7 s vaś lićaripe; 200,000 rândurja (9.8 MB) ≈ 15 s; 500,000 rândurja (24.9 MB) ≈ 32 s, e memoriaja JS pašes 290 MB; e tab-urja Statistica ai Korelacie barjon pašes linear e rândurenca. **O parsing ai o inferenca e tipurjengi si kerde pe thread-i o bari (bi Web Worker vaj streaming ȟaj - planuime)**, so o foi na ȟuvlil kana si lićardo jekh bari fișieri.
- Jekh drom lokho e parsingoske e numerengo (rezultatura jekhe, probime pe 9,000 șiruri e testoha) ai nota vaś `.xlsx` andre zona vaś ćhiv.
- O eksporto e graficonengo sar SVG/PNG sas dži akana ("⬇ SVG" / "⬇ PNG").

## Nevi funkcie (7.2.0)

- **Rodipe andre tabela pal relevanca** (BM25, tolerancia vaś greșele, diakritikurja ignorime), kana i tabela nai manuală sortire; o indikatori sikavel "· pal relevanca". Zuraljol maximum pe 20000 rândurja; pese kodo limit ačhel o purano rodipe literalo.
- **"Datura personale"**: scanil lokal e celulen so dikhen (e-mail, telefon, IBAN, CNP, kartela, IP, sekreturja; opcional anava/adrese, but falși pozitive), sikavel jekh tabela e potrivirenca ai eksportil jekh CSV e valorenca garavde (înlocuire sasti vaj partiala). E rezultatura si indikative: te nai potrivire na garantil kaj e datura nai si informacie personale.
- E modulurja jekhetane "fff-kit" si ćhide andre (i versia andre subsol phravel o dialogo e transparencako); i aplikacia na lićarel stocare, ai o dialogo vaś backup nai ćhi te garavel.
- E nevi teksturja si pe 7 čhibja e interfaceske; **e prevodurja na si probime e manușenca so vakeren e čhib sar dej.**

## Ghid e ćirdinoreske

1. Alosar i čhib andar o meni e čhibjengo.
2. Tela "Nevi datura" cirdel jekh fișieri CSV/TSV/JSON, thav "Alosar fișieri" vaj "Thav datura" (pașaj "Lićar"); vaj alosar jekh demo set e datenge.
3. Andre tab-i Tabela sortiriis klikindoj pe capul; "+ Thav" tela Filtre ćhivel jekh condicia (Enter konfirmil).
4. Tela "Instrumentura vaś datura" šaj te kiraves e dublurja, te kiraves e spațiurja, te kereș jekh "+ Kolonă kalkulime" vaj te rindes/garaves e kolonen.
5. Andre Grafice alosares o tipo, e aksi X ai Y ai e agregacia, pașaj opcional e regresia vaj e intervale; te cirdes "⬇ SVG" / "⬇ PNG".
6. Andre Pivot alosares e rândurja, e kolone, e valoarea ai e agregacia, pașaj "Eksporto CSV".
7. Andre Korelacie alosares e metoda (Pearson vaj Spearman).
8. "Garav sesiuni" garavel ćiri buti andre jekh fișieri, so kontinuines e "Lićar sesiuni".
9. Esc phandel e phravde paneluri (formularo e kolonako, zona vaś thavipe, o phandlo "Vaś").

## Privatnost ai rețea

- I aplikacia na užarel `localStorage`, `sessionStorage` vaj IndexedDB ai na kerel ni jekh cerere e rețeaki (bi `fetch`, CDN vaj skriptura exterioare). E lićarde datura si procesime andre memoria ai našen pala o reload, ćhuče so garaves prin eksporturja.
- Si ando numai linkurja, phravde kana klikines, ko Buy Me a Coffee ai chiuta.github.io.

## Rularipe lokal / offline

Cirdel `index.html` ai phrav-les andre jekh browseri; na trubul internet.

## Istoria / Changelog

### 8.2.0 — 2026-10-27
- Importo e puranone Excel `.xls` (BIFF8) ai Parquet (tabele plate; bi kompresia/Snappy/GZIP; PLAIN/dictionar) e cititorurenca kerde pe vast, bi bibliotecă; mesajurja sasti vaś so na si cirdino. Testurja: `tests/xls-parquet.test.mjs` (38 verifikaciji, fixturja kerde e LibreOffice ai pyarrow). O eksporto e graficonengo ko SVG/PNG sas dži akana.

### 8.1.0 — 2026-10-27
- Importo Excel (`.xlsx`/`.xlsm`, o primo foi dikhlo) jekhe kompakto cititoreja bi dependencie.
- Test vaś performansa `tests/perf.test.mjs` e numerenca indikative andre README; jekh drom lokho e parsingoske e numerengo.
- Na kerdo: Parquet (planuime), Web Worker / streaming (planuime), o purano `.xls`.
- Si dži akana: eksporto e graficonengo ko SVG/PNG. Nevo test: `tests/xlsx.test.mjs`.

### 8.0.0 — 2026-10-26

- **Notebook reproducibilo** (nevo tab "Notebook"): sa filtri, "Našav e dublurja", "Kiravel e spațiurja", kolonă kalkulime, paruvipe e tiposke, garavipe/rindo e kolonengo, sortiripe ai pivot si pisime sar pas. E pasurja šaj te si phandle, rindne nevo, rodine (valoarea e filtroski, formula) ai našade, e lićaripe jekhetane pe datura lićarde.
- **Zuraljar pe aver fișieri…**: e pasurja si ćhide pale pe aver CSV/TSV/JSON (e kolone si potrivime pal anav; e pasurja so na zuraljon si ćhinde ai phandle). **Eksporto/importo notebook `.json`** (bi datura), **eksporto skripto JS** (Node 18+, bi dependencie: lićarel e funkcie e aplikacijake korkori, so del o ledo CSV; jekh pivot džal ko dujto CSV) ai **eksporto SQL** (lanț CTE, PostgreSQL/standard; formule bi ekvivalenti SQL si markime TODO).
- Rodipe e greșelengo: e eksporturja CSV e aplikacijake incepinas e `BOM` ai jekh virgula (jekh kolonă e capuluj ćhuči); akana numai `BOM`. "Našav e dublurja" akana ţinel o izvori jekhutno (o paruvipe e tiposke e kolonako pala deduplicare del ȟarde valori).
- Limite: nai joinurja maškar fișierura; o tekst e lićarde fișierisko ačhel andre memoria e fojake vaś rulari nevi (na garavel).

- 7.3.5 — 2026-10-22: fff-kit 1.1.4: ținte vaś atingere ai minimo mărimea e tekstoski
- 7.3.4 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600,000 iteracie, protekcia pašo clickjacking
- 7.3.2 — 2026-10-22: **rodipe**: e demo setura, e chips-urja e eksempluri, eksemplo vaś thavipe, e numeratorurja e ćuće rândurengo/kolonengo ai e etichete e selectorosko e čhibjako akana džan i alosardi čhib.
- 7.3.1 — 2026-10-22: **rodipe**: o titlu e fojako akana džal i alosardi čhib.
### 7.3.3 — 2026-10-22
- Jekh indikatori "Datura andre memoria" paše e informacie e fișierisko (mărimea e tekstoski lićardo; memoria JS e tab-iske andre tooltip kana o browseri phenel), jekh avertizare vaś fișierura majbare sar 50 MB ai jekh mesaji te i citire e fișierisko našti.
- Mobil: ni jekh tekst tel 12 px ai ținte vaś atingere majanglal 24 px (WCAG 2.5.8).

### 7.2.0 — 14 oktombri 2026
- Rodipe andre tabela pal relevanca (FFF.search), ţinindoj o manuală sortire.
- "Datura personale": scanare lokală ai eksporto CSV garavdo (FFF.pii).
- E modulurja jekhetane core, label, bundle, search, pii; nevo testurja: `tests/fff-r8.test.mjs`.

### 7.1.4 — 12 oktombri 2026
- I versia ai i data e ankaramutne nevo-kerdipeske si sikade andre aplikacia (subsol).

### 7.1.3 — 11 oktombri 2026
- O demo set Iris akana ȟal e klasika 150 rândurja (angla 20).
- O sortiripe si ankalado klikindoj kaj kaj pe celula e capuluj (na numai pe anav), ȟal `aria-sort` ai buti e tastatura; o selectori e tiposke na sortil.
- Rodipe vaś skewness: i formula ajustime akana lićarel i devijacia standard e populaciake andre standardizare (probime e scipy `skew(bias=False)`).
- I devijacia standard si markime "(n−1)" (eșantion) pe sa e 7 čhibja.
- CSP: `connect-src 'none'` (i aplikacia na kerel ni jekh cerere e rețeaki).

### 7.1.2 — 11 oktombri 2026
- Sigurancia: i kolonă kalkulime lićarel o korkoro evaluatori e eksprisiengo (bi `eval`/`new Function`); o CSP na ȟal majbut `'unsafe-eval'` ai `'unsafe-inline'` vaś skriptura (script-src pal hash SHA-256), ai `worker-src` si `'none'`. O sikavipe e formulengo dži akana si jekh (probime pe 25 eksprisie).
- Formule: nevi funkcie `floor`, `ceil`, `exp`, `log10`, `sin`, `cos`, i konstanta `pi` ai o operatori ternaro `a>b?x:y`, e sikavipeja nevo pe sa e 7 čhibja.
- Aksesibilitate: e tab-urja akana šaj te si ćirdine e tastaturaja (Tab, tire, Home/End, Enter/Space), e rolurjenca ARIA `tablist`/`tab`/`tabpanel`.
- Printiripe: jekh stilo e printiripeske so ţinel numai o paneli aktivo.

### 7.1.1 — 11 oktombri 2026
- Aksesibilitate: capul h1, zona kerdi (main), etichete vaś selectori e čhibjako ai o buton e temaki, regiuni e statuske vaś notificacie; verifikacia axe bi violacie.
- Tab-i Korelacie: legenda e eksplikaciake ai o majzuralo per e kolonengo, pe sa e 7 čhibja.
- Versia nevo-kerdi ko v7.1.1.

## Licenca

MIT — dikh o fișieri LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf
